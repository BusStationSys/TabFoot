import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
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
      'Formulário validado. A autenticação será conectada quando o contrato da API estiver disponível.',
    );
  }
}
