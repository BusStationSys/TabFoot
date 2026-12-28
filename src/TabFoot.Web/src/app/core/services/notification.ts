import { Service, signal } from '@angular/core';

export interface Notification {
  readonly id: number;
  readonly message: string;
}

/** Success messages shown by `MainLayout`, so that they survive a route change. */
@Service()
export class NotificationService {
  private nextId = 0;
  private readonly state = signal<readonly Notification[]>([]);

  readonly notifications = this.state.asReadonly();

  success(message: string): void {
    const id = this.nextId++;
    this.state.update((current) => [...current, { id, message }]);
  }

  dismiss(id: number): void {
    this.state.update((current) => current.filter((notification) => notification.id !== id));
  }
}
