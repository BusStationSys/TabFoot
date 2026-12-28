import { Component, computed, inject, linkedSignal, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { form, FormField, maxLength, submit, validate } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  AlertComponent,
  ButtonDirective,
  CardBodyComponent,
  CardComponent,
  FormControlDirective,
  FormFeedbackComponent,
  FormLabelDirective,
  PageItemDirective,
  PageLinkDirective,
  PaginationComponent,
  SpinnerComponent,
} from '@coreui/angular';
// One module per icon: the package index loads hundreds of files in tests.
import { cilMagnifyingGlass } from '@coreui/icons/dist/esm/free/cil-magnifying-glass';
import { cilPencil } from '@coreui/icons/dist/esm/free/cil-pencil';
import { cilTrash } from '@coreui/icons/dist/esm/free/cil-trash';
import { IconDirective } from '@coreui/icons-angular';
import { NgxDatatableModule, SortPropDir } from '@swimlane/ngx-datatable';
import { catchError, firstValueFrom, map, of, switchMap, tap } from 'rxjs';
import { PagedResult } from '../../../../core/models/paged-result';
import { readErrorMessage } from '../../../../core/models/validation-errors';
import { NotificationService } from '../../../../core/services/notification';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { fieldError } from '../../../../shared/forms/field-error';
import { LocalDatePipe } from '../../../../shared/pipes/local-date';
import {
  hasFilters,
  readFilter,
  readPageNumber,
  toQueryParams,
} from '../../components/competition-filter-query';
import { CompetitionApiService } from '../../data-access/competition-api';
import { CompetitionFilter, CompetitionOrder, CompetitionResponse } from '../../models/competition';

const PAGE_SIZE = 10;

/** Sortable columns: property of the grid and its value in the API. */
const ORDER_BY_PROP: Readonly<Record<string, CompetitionOrder>> = {
  descricao: 'Descricao',
  dataInicio: 'DataInicio',
  dataTermino: 'DataTermino',
};

@Component({
  imports: [
    AlertComponent,
    ButtonDirective,
    CardBodyComponent,
    CardComponent,
    ConfirmDialog,
    FormControlDirective,
    FormFeedbackComponent,
    FormField,
    FormLabelDirective,
    IconDirective,
    LocalDatePipe,
    NgxDatatableModule,
    PageItemDirective,
    PageLinkDirective,
    PaginationComponent,
    RouterLink,
    SpinnerComponent,
  ],
  selector: 'app-competition-list',
  templateUrl: './competition-list.html',
})
export class CompetitionList {
  private readonly api = inject(CompetitionApiService);
  private readonly notification = inject(NotificationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly confirmDialog = viewChild.required(ConfirmDialog);
  private readonly params = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });
  private readonly reloads = signal(0);

  protected readonly icons = { view: cilMagnifyingGlass, edit: cilPencil, delete: cilTrash };
  protected readonly fieldError = fieldError;

  protected readonly filter = computed(() => readFilter(this.params()));
  protected readonly filtered = computed(() => hasFilters(this.filter()));
  protected readonly page = signal<PagedResult<CompetitionResponse> | null>(null);
  protected readonly rows = computed(() => [...(this.page()?.data ?? [])]);
  protected readonly loading = signal(true);
  protected readonly loadError = signal('');
  protected readonly deleteError = signal('');

  protected readonly sorts = computed<SortPropDir[]>(() => {
    const { orderBy, descending } = this.filter();
    const prop = Object.keys(ORDER_BY_PROP).find((key) => ORDER_BY_PROP[key] === orderBy);

    return prop ? [{ prop, dir: descending ? 'desc' : 'asc' }] : [];
  });

  private readonly filterValue = linkedSignal(() => {
    const { descricao, dataInicio, dataTermino } = this.filter();

    return { descricao, dataInicio, dataTermino };
  });

  protected readonly filterForm = form(this.filterValue, (path) => {
    maxLength(path.descricao, 75, { message: 'A descrição deve ter no máximo 75 caracteres.' });
    validate(path.dataTermino, ({ value, valueOf }) =>
      value() && valueOf(path.dataInicio) && value() < valueOf(path.dataInicio)
        ? { kind: 'period', message: 'A Data de Término não pode ser anterior à Data de Início.' }
        : null,
    );
  });

  constructor() {
    const request = computed(() => ({
      filter: this.filter(),
      pageNumber: readPageNumber(this.params()),
      reload: this.reloads(),
    }));

    toObservable(request)
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.loadError.set('');
        }),
        switchMap(({ filter, pageNumber }) =>
          this.api.getPage(filter, pageNumber, PAGE_SIZE).pipe(
            map((page) => ({ page, pageNumber, error: '' })),
            catchError((error: unknown) =>
              of({ page: null, pageNumber, error: readErrorMessage(error) }),
            ),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(({ page, pageNumber, error }) => {
        // The last page can disappear after a delete.
        if (page && page.totalPages > 0 && pageNumber > page.totalPages) {
          this.goToPage(page.totalPages);
          return;
        }

        this.page.set(page);
        this.loadError.set(error);
        this.loading.set(false);
      });
  }

  protected async search(event: SubmitEvent): Promise<void> {
    event.preventDefault();

    await submit(this.filterForm, {
      action: async () => {
        const value = this.filterValue();
        this.applyFilter({ ...this.filter(), ...value, descricao: value.descricao.trim() });
      },
      onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
    });
  }

  protected clearFilters(): void {
    this.filterForm().reset({ descricao: '', dataInicio: '', dataTermino: '' });
    this.applyFilter({ ...this.filter(), descricao: '', dataInicio: '', dataTermino: '' });
  }

  protected sort(sorts: SortPropDir[]): void {
    const sort = sorts[0];
    const orderBy = sort && ORDER_BY_PROP[String(sort.prop)];

    if (orderBy) {
      this.applyFilter({ ...this.filter(), orderBy, descending: sort.dir === 'desc' });
    }
  }

  protected goToPage(pageNumber: number): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: toQueryParams(this.filter(), pageNumber),
    });
  }

  protected reload(): void {
    this.reloads.update((count) => count + 1);
  }

  protected async remove(competition: CompetitionResponse): Promise<void> {
    this.deleteError.set('');

    const confirmed = await this.confirmDialog().open({
      title: 'Excluir competição',
      message: `Deseja excluir a competição "${competition.descricao}"?`,
      confirmLabel: 'Excluir',
    });

    if (!confirmed) {
      return;
    }

    try {
      await firstValueFrom(this.api.delete(competition.id), { defaultValue: undefined });
      this.notification.success('Competição excluída.');
      this.reload();
    } catch (error) {
      this.deleteError.set(readErrorMessage(error));
    }
  }

  private applyFilter(filter: CompetitionFilter): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: toQueryParams(filter),
    });
  }
}
