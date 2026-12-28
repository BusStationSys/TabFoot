import { DatePipe, DOCUMENT } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  AlertComponent,
  ButtonDirective,
  CardBodyComponent,
  CardComponent,
  SpinnerComponent,
  TableDirective,
} from '@coreui/angular';
import { firstValueFrom } from 'rxjs';
import { readErrorMessage } from '../../../../core/models/validation-errors';
import { LocalDatePipe } from '../../../../shared/pipes/local-date';
import { hasFilters, readFilter } from '../../components/competition-filter-query';
import { CompetitionApiService } from '../../data-access/competition-api';
import { CompetitionResponse } from '../../models/competition';

@Component({
  imports: [
    AlertComponent,
    ButtonDirective,
    CardBodyComponent,
    CardComponent,
    DatePipe,
    LocalDatePipe,
    RouterLink,
    SpinnerComponent,
    TableDirective,
  ],
  selector: 'app-competition-report',
  styleUrl: './competition-report.scss',
  templateUrl: './competition-report.html',
})
export class CompetitionReport implements OnInit {
  private readonly api = inject(CompetitionApiService);
  private readonly document = inject(DOCUMENT);

  protected readonly filter = readFilter(inject(ActivatedRoute).snapshot.queryParamMap);
  protected readonly filtered = hasFilters(this.filter);
  protected readonly rows = signal<readonly CompetitionResponse[] | null>(null);
  protected readonly issuedAt = signal<Date | null>(null);
  protected readonly loadError = signal('');

  ngOnInit(): void {
    void this.load();
  }

  protected async load(): Promise<void> {
    this.loadError.set('');

    try {
      this.rows.set(await firstValueFrom(this.api.getAll(this.filter)));
      this.issuedAt.set(new Date());
    } catch (error) {
      this.loadError.set(readErrorMessage(error));
    }
  }

  protected print(): void {
    this.document.defaultView?.print();
  }
}
