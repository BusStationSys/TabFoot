import { Pipe, PipeTransform } from '@angular/core';

/** Formats `yyyy-MM-dd` as `dd/MM/yyyy` without `Date`, which could move it to the previous day. */
@Pipe({ name: 'localDate' })
export class LocalDatePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '');

    return match ? `${match[3]}/${match[2]}/${match[1]}` : '—';
  }
}
