import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import {
  ButtonCloseDirective,
  ButtonDirective,
  type INavData,
  SidebarComponent,
  SidebarFooterComponent,
  SidebarHeaderComponent,
  SidebarNavComponent,
  SidebarToggleDirective,
  ToastBodyComponent,
  ToastComponent,
  ToasterComponent,
} from '@coreui/angular';
import { AuthService } from '../../core/services/auth';
import { NotificationService } from '../../core/services/notification';

@Component({
  imports: [
    ButtonCloseDirective,
    ButtonDirective,
    RouterLink,
    RouterOutlet,
    SidebarComponent,
    SidebarFooterComponent,
    SidebarHeaderComponent,
    SidebarNavComponent,
    SidebarToggleDirective,
    ToastBodyComponent,
    ToastComponent,
    ToasterComponent,
  ],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly notification = inject(NotificationService);
  protected readonly user = this.auth.user;

  /** Cada nova entidade acrescenta uma linha aqui. */
  protected readonly navItems: INavData[] = [
    { name: 'Painel', url: '/app/dashboard' },
    { name: 'Competições', url: '/app/competitions' },
  ];

  protected logout(): void {
    this.auth.endSession();
    void this.router.navigate(['/login']);
  }
}