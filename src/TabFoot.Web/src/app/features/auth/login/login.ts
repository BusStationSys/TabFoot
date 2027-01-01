import { Component, inject, input, signal } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { AlertComponent, ButtonDirective, SpinnerComponent } from '@coreui/angular';
import { firstValueFrom } from 'rxjs';
import { isApiError, readErrorMessage } from '../../../core/models/validation-errors';
import { AuthService } from '../../../core/services/auth';
import { fieldError } from '../../../shared/forms/field-error';
import { AuthApiService } from '../data-access/auth-api';

const HOME = '/app/dashboard';

@Component({
  imports: [AlertComponent, ButtonDirective, FormField, SpinnerComponent],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly api = inject(AuthApiService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** Filled by the router from `?reason=` and `?returnUrl=`. */
  readonly reason = input<string>();
  readonly returnUrl = input<string>();

  private readonly credentials = signal({
    email: '',
    password: '',
  });

  protected readonly fieldError = fieldError;
  protected readonly error = signal('');

  protected readonly loginForm = form(this.credentials, (path) => {
    required(path.email, { message: 'Informe seu e-mail.' });
    email(path.email, { message: 'Informe um e-mail válido.' });
    required(path.password, { message: 'Informe sua senha.' });
  });

  protected async submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();

    if (this.loginForm().submitting()) {
      return;
    }

    this.error.set('');

    const sent = await submit(this.loginForm, async () => {
      try {
        const { email: address, password } = this.credentials();
        const session = await firstValueFrom(
          this.api.login({ email: address.trim(), senha: password }),
        );

        this.auth.startSession(session);
        await this.router.navigateByUrl(this.destination());
      } catch (error) {
        this.error.set(this.messageOf(error));
      }

      return null;
    });

    if (!sent) {
      this.loginForm().errorSummary()[0]?.fieldTree().focusBoundControl();
    }
  }

  /** Accepts internal pages only, because the address bar can be changed by anyone. */
  private destination(): string {
    const returnUrl = this.returnUrl();

    return returnUrl?.startsWith('/app/') ? returnUrl : HOME;
  }

  private messageOf(error: unknown): string {
    if (isApiError(error) && error.status === 401) {
      return 'E-mail ou senha inválidos.';
    }

    if (isApiError(error) && error.status === 429) {
      return 'Muitas tentativas. Aguarde um minuto e tente novamente.';
    }

    return readErrorMessage(error);
  }
}