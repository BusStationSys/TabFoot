import { TestBed } from '@angular/core/testing';
import { NotificationService } from './notification';

describe('NotificationService', () => {
  it('keeps each message until it is dismissed', () => {
    const service = TestBed.inject(NotificationService);

    service.success('Primeira');
    service.success('Segunda');
    service.dismiss(service.notifications()[0].id);

    expect(service.notifications().map(({ message }) => message)).toEqual(['Segunda']);
  });
});
