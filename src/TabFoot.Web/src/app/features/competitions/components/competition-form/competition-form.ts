import { DatePipe } from '@angular/common';
import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import {
  form,
  FormField,
  max,
  maxLength,
  min,
  required,
  submit,
  validate,
} from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import {
  AlertComponent,
  ButtonDirective,
  FormControlDirective,
  FormFeedbackComponent,
  FormLabelDirective,
  SpinnerComponent,
} from '@coreui/angular';
import { readErrorMessage, readValidationErrors } from '../../../../core/models/validation-errors';
import { fieldError } from '../../../../shared/forms/field-error';
import { LocalDatePipe } from '../../../../shared/pipes/local-date';
import { CompetitionRequest, CompetitionResponse } from '../../models/competition';

export type CompetitionFormMode = 'read' | 'create' | 'edit';

interface CompetitionFormValue {
  descricao: string;
  dataInicio: string;
  dataTermino: string;
  pontoVitoria: number | null;
  pontoEmpate: number | null;
}

const DEFAULT_VALUE: CompetitionFormValue = {
  descricao: '',
  dataInicio: '',
  dataTermino: '',
  pontoVitoria: 3,
  pontoEmpate: 1,
};

const FIELDS = Object.keys(DEFAULT_VALUE) as (keyof CompetitionFormValue)[];

@Component({
  imports: [
    AlertComponent,
    ButtonDirective,
    DatePipe,
    FormControlDirective,
    FormFeedbackComponent,
    FormField,
    FormLabelDirective,
    LocalDatePipe,
    RouterLink,
    SpinnerComponent,
  ],
  selector: 'app-competition-form',
  templateUrl: './competition-form.html',
})
export class CompetitionForm {
  readonly mode = input.required<CompetitionFormMode>();
  readonly record = input<CompetitionResponse | null>(null);
  /** Saves the record. A rejection carries the `ApiError`, which is shown in the form. */
  readonly save = input<(request: CompetitionRequest) => Promise<void>>();

  private readonly value = linkedSignal<CompetitionFormValue>(() => {
    const record = this.record();

    return record
      ? {
          descricao: record.descricao,
          dataInicio: record.dataInicio,
          dataTermino: record.dataTermino,
          pontoVitoria: record.pontoVitoria,
          pontoEmpate: record.pontoEmpate,
        }
      : { ...DEFAULT_VALUE };
  });

  protected readonly fieldError = fieldError;
  protected readonly alerts = signal<readonly string[]>([]);
  protected readonly cancelLink = computed(() => {
    const record = this.record();

    return record ? ['/app/competitions', record.id] : ['/app/competitions'];
  });

  protected readonly competitionForm = form(this.value, (path) => {
    required(path.descricao, { message: 'Informe a descrição.' });
    validate(path.descricao, ({ value }) =>
      value() && !value().trim() ? { kind: 'blank', message: 'Informe a descrição.' } : null,
    );
    maxLength(path.descricao, 75, { message: 'A descrição deve ter no máximo 75 caracteres.' });

    required(path.dataInicio, { message: 'Informe a data de início.' });
    required(path.dataTermino, { message: 'Informe a data de término.' });

    for (const date of [path.dataInicio, path.dataTermino]) {
      validate(date, ({ value }) =>
        value() && !/^\d{4}-\d{2}-\d{2}$/.test(value())
          ? { kind: 'date', message: 'Informe uma data válida.' }
          : null,
      );
    }

    validate(path.dataTermino, ({ value, valueOf }) =>
      value() && valueOf(path.dataInicio) && value() < valueOf(path.dataInicio)
        ? { kind: 'period', message: 'A Data de Término não pode ser anterior à Data de Início.' }
        : null,
    );

    required(path.pontoVitoria, { message: 'Informe os pontos por vitória.' });
    required(path.pontoEmpate, { message: 'Informe os pontos por empate.' });

    for (const points of [path.pontoVitoria, path.pontoEmpate]) {
      min(points, 0, { message: 'Informe um número de 0 a 255.' });
      max(points, 255, { message: 'Informe um número de 0 a 255.' });
      validate(points, ({ value }) => {
        const current = value();

        return current !== null && !Number.isInteger(current)
          ? { kind: 'integer', message: 'Informe um número inteiro.' }
          : null;
      });
    }

    validate(path.pontoVitoria, ({ value, valueOf }) => {
      const win = value();
      const draw = valueOf(path.pontoEmpate);

      return win !== null && draw !== null && draw >= win
        ? {
            kind: 'points',
            message: 'O Ponto por Vitória deve ser MAIOR que o Ponto por Empate.',
          }
        : null;
    });
  });

  readonly dirty = computed(() => this.competitionForm().dirty());

  protected async submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();

    if (this.competitionForm().submitting()) {
      return;
    }

    this.alerts.set([]);

    const saved = await submit(this.competitionForm, async () => {
      try {
        await this.save()?.(this.toRequest());

        return null;
      } catch (error) {
        return this.toFieldErrors(error);
      }
    });

    if (!saved) {
      this.competitionForm().errorSummary()[0]?.fieldTree().focusBoundControl();
    }
  }

  private toRequest(): CompetitionRequest {
    const { descricao, dataInicio, dataTermino, pontoVitoria, pontoEmpate } = this.value();

    return {
      descricao: descricao.trim(),
      dataInicio,
      dataTermino,
      pontoVitoria: pontoVitoria ?? 0,
      pontoEmpate: pontoEmpate ?? 0,
    };
  }

  /** Errors of known fields go below the field. The others go to the alert. */
  private toFieldErrors(error: unknown) {
    const errors = readValidationErrors(error);

    if (errors.size === 0) {
      this.alerts.set([readErrorMessage(error)]);
    }

    return [...errors].flatMap(([name, messages]) => {
      const field = FIELDS.find((key) => key.toLowerCase() === name);

      if (!field) {
        this.alerts.update((current) => [...current, ...messages]);
        return [];
      }

      const fieldTree = this.competitionForm[field];

      return messages.map((message) => ({ kind: 'server', message, fieldTree }));
    });
  }
}
