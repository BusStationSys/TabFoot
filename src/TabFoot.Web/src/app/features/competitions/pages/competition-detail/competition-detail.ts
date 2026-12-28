import { Component, computed, inject, input, OnInit, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  AlertComponent,
  ButtonDirective,
  CardBodyComponent,
  CardComponent,
  SpinnerComponent,
} from '@coreui/angular';
import { firstValueFrom } from 'rxjs';
import { ConfirmsLeave } from '../../../../core/guards/unsaved-changes-guard';
import { isApiError, readErrorMessage } from '../../../../core/models/validation-errors';
import { NotificationService } from '../../../../core/services/notification';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import {
  CompetitionForm,
  CompetitionFormMode,
} from '../../components/competition-form/competition-form';
import { CompetitionApiService } from '../../data-access/competition-api';
import { CompetitionRequest, CompetitionResponse } from '../../models/competition';

@Component({
  imports: [
    AlertComponent,
    ButtonDirective,
    CardBodyComponent,
    CardComponent,
    CompetitionForm,
    ConfirmDialog,
    RouterLink,
    SpinnerComponent,
  ],
  selector: 'app-competition-detail',
  templateUrl: './competition-detail.html',
  host: { '(window:beforeunload)': 'onBeforeUnload($event)' },
})
export class CompetitionDetail implements ConfirmsLeave, OnInit {
  private readonly api = inject(CompetitionApiService);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);

  /** From the route data. */
  readonly mode = input.required<CompetitionFormMode>();
  /** From the route path. Missing in create mode. */
  readonly id = input<string>();

  private readonly confirmDialog = viewChild.required(ConfirmDialog);
  private readonly competitionForm = viewChild(CompetitionForm);
  private readonly saved = signal(false);

  protected readonly record = signal<CompetitionResponse | null>(null);
  protected readonly loading = signal(false);
  protected readonly loadError = signal('');
  protected readonly notFound = signal(false);
  protected readonly deleteError = signal('');
  protected readonly deleting = signal(false);

  protected readonly title = computed(() => {
    switch (this.mode()) {
      case 'create':
        return 'Nova competição';
      case 'edit':
        return 'Editar competição';
      case 'read':
        return this.record()?.descricao ?? 'Competição';
    }
  });

  ngOnInit(): void {
    void this.load();
  }

  confirmLeave(): boolean | Promise<boolean> {
    return (
      !this.hasUnsavedChanges() ||
      this.confirmDialog().open({
        title: 'Descartar alterações',
        message: 'Há alterações que ainda não foram salvas. Deseja sair sem salvar?',
        confirmLabel: 'Sair sem salvar',
      })
    );
  }

  protected onBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.hasUnsavedChanges()) {
      event.preventDefault();
    }
  }

  protected async load(): Promise<void> {
    const id = this.id();

    if (!id) {
      return;
    }

    this.loading.set(true);
    this.loadError.set('');

    try {
      this.record.set(await firstValueFrom(this.api.getById(id)));
    } catch (error) {
      this.notFound.set(isApiError(error) && error.status === 404);
      this.loadError.set(readErrorMessage(error));
    } finally {
      this.loading.set(false);
    }
  }

  protected readonly save = async (request: CompetitionRequest): Promise<void> => {
    let id = this.id();

    if (id) {
      await firstValueFrom(this.api.update(id, request), { defaultValue: undefined });
    } else {
      id = (await firstValueFrom(this.api.create(request))).id;
    }

    this.saved.set(true);
    this.notification.success('Competição salva.');
    // Read mode loads the record again, because the update returns no body.
    void this.router.navigate(['/app/competitions', id], { queryParamsHandling: 'preserve' });
  };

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

    this.deleting.set(true);

    try {
      await firstValueFrom(this.api.delete(competition.id), { defaultValue: undefined });
      this.notification.success('Competição excluída.');
      void this.router.navigate(['/app/competitions'], { queryParamsHandling: 'preserve' });
    } catch (error) {
      this.deleteError.set(readErrorMessage(error));
    } finally {
      this.deleting.set(false);
    }
  }

  private hasUnsavedChanges(): boolean {
    return !this.saved() && (this.competitionForm()?.dirty() ?? false);
  }
}
