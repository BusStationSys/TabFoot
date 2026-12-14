import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppFooter } from '../components/app-footer/app-footer';
import { AppHeader } from '../components/app-header/app-header';
import { AppSidebar } from '../components/app-sidebar/app-sidebar';

@Component({
  imports: [AppFooter, AppHeader, AppSidebar, RouterOutlet],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {}
