import { Component, input, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { ButtonDirective } from '@coreui/angular';

@Component({
  imports: [ButtonDirective, FormField],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  /** Filled by the router from `?reason=`. */
  readonly reason = input<string>();

  private readonly credentials = signal({
    email: '',
    password: '',
  });

  protected readonly loginForm = form(this.credentials, (path) => {
    required(path.email);
    required(path.password);
  });
  protected readonly integrationMessage = signal('');

  protected submit(event: SubmitEvent): void {
    event.preventDefault();
    this.loginForm().markAsTouched();

    if (!this.loginForm().valid()) {
      return;
    }

    this.integrationMessage.set(
      'O login ainda não está disponível. Em desenvolvimento, recarregue a página para entrar.',
    );
  }
}