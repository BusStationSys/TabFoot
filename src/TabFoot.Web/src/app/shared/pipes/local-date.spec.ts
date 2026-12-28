import { LocalDatePipe } from './local-date';

describe('LocalDatePipe', () => {
  const pipe = new LocalDatePipe();

  it('keeps the day of a date-only value', () => {
    expect(pipe.transform('2026-01-01')).toBe('01/01/2026');
  });

  it('shows a dash for an empty value', () => {
    expect(pipe.transform('')).toBe('—');
    expect(pipe.transform(null)).toBe('—');
  });
});
