import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NotificationService } from '../../core/services/notification';
import { MainLayout } from './main-layout';

describe('MainLayout', () => {
  beforeEach(() => {
    // jsdom has no matchMedia, which the CoreUI sidebar uses.
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addListener: () => undefined,
      removeListener: () => undefined,
    }));
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('shows "Competições" right below "Painel"', async () => {
    const fixture = TestBed.createComponent(MainLayout);
    await fixture.whenStable();

    const links = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll('c-sidebar-nav a'),
    ].map((link) => [link.textContent?.trim(), link.getAttribute('href')]);

    expect(links.slice(0, 2)).toEqual([
      ['Painel', '/app/dashboard'],
      ['Competições', '/app/competitions'],
    ]);
  });

  it('shows the success messages', async () => {
    const fixture = TestBed.createComponent(MainLayout);
    TestBed.inject(NotificationService).success('Competição salva.');
    await fixture.whenStable();

    const toast = (fixture.nativeElement as HTMLElement).querySelector('c-toast');
    expect(toast?.textContent).toContain('Competição salva.');
  });
});
