import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h1>Detall de l'esdeveniment #{{ eventId() }}</h1>

      <nav aria-label="Pestanyes del detall">
        <button type="button" (click)="selectTab('detall')">Detall</button>
        <button type="button" (click)="selectTab('places')">Places</button>
        <button type="button" (click)="selectTab('data')">Data</button>
      </nav>

      @switch (activeTab()) {
        @case ('places') {
          <p>Informació de places i aforament per a l'esdeveniment {{ eventId() }}.</p>
        }
        @case ('data') {
          <p>Data, horari i ubicació de l'esdeveniment {{ eventId() }}.</p>
        }
        @default {
          <p>Descripció completa de l'esdeveniment {{ eventId() }}.</p>
        }
      }

      <button type="button" (click)="backToList()">Tornar al catàleg</button>
      <a routerLink="/events">Enllaç directe</a>
    </section>
  `,
})
export class EventDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly eventId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: '' }
  );

  readonly activeTab = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('tab') ?? 'detall')),
    { initialValue: 'detall' }
  );

  selectTab(tab: 'detall' | 'places' | 'data'): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  backToList(): void {
    this.router.navigate(['/events']);
  }
}
