import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dashboard-home',
  styleUrl: './dashboard-home.scss',
  templateUrl: './dashboard-home.html',
})
export class DashboardHome {
  protected readonly activeTournaments = signal(0);
  protected readonly registeredTeams = signal(0);
  protected readonly scheduledMatches = signal(0);
  protected readonly summary = computed(() => [
    { label: 'Torneios ativos', value: this.activeTournaments() },
    { label: 'Equipes cadastradas', value: this.registeredTeams() },
    { label: 'Partidas agendadas', value: this.scheduledMatches() },
  ]);
}
