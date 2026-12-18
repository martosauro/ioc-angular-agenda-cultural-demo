import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { AuthService } from './core/services/auth.service';

interface BreadcrumbItem {
  label: string;
  url?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a href="#main-content" class="skip-link">Saltar al contingut principal</a>

    <header class="topbar">
      <nav aria-label="Navegació principal" class="nav">
        <a routerLink="/events" routerLinkActive="active">Esdeveniments</a>
        <a routerLink="/gestio" routerLinkActive="active">Gestió</a>
        @if (!authService.isAuthenticated()) {
          <a routerLink="/login" routerLinkActive="active">Login</a>
        } @else {
          <span class="user">{{ authService.currentUser() }}</span>
          <button type="button" (click)="logout()">Tancar sessió</button>
        }
      </nav>

      <nav aria-label="Breadcrumb" class="breadcrumb">
        @for (item of breadcrumbs(); track item.label; let last = $last) {
          @if (item.url && !last) {
            <a [routerLink]="item.url">{{ item.label }}</a>
            <span aria-hidden="true">/</span>
          } @else {
            <span aria-current="page">{{ item.label }}</span>
          }
        }
      </nav>
    </header>

    <main id="main-content">
      <router-outlet />
    </main>
  `,
  styles: [`
    .skip-link {
      position: absolute;
      top: -50px;
      left: 0;
      background: #245bff;
      color: white;
      padding: 8px 16px;
      z-index: 100;
      font-weight: bold;
      border-radius: 0 0 4px 0;
      transition: top 0.3s ease;
    }
    .skip-link:focus {
      top: 0;
    }
    .topbar {
      background: #ffffff;
      border-bottom: 1px solid #cbd5e1;
      padding: 12px 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .nav {
      display: flex;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
    }
    .nav a {
      text-decoration: none;
      color: #334155;
      font-weight: 600;
    }
    .nav a.active {
      color: #245bff;
      text-decoration: underline;
    }
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.9rem;
      color: #64748b;
    }
    main {
      padding: 20px;
      background-color: #f1f5f9;
      min-height: 100vh;
    }
  `]
})
export class AppComponent {
  title = 'ioc-angular-agenda-cultural-demo';

  private readonly router = inject(Router);
  readonly authService = inject(AuthService);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  readonly breadcrumbs = computed<BreadcrumbItem[]>(() => {
    const cleanUrl = (this.currentUrl() || '/events').split('?')[0];
    const segments = cleanUrl.split('/').filter(Boolean);

    if (segments.length === 0 || segments[0] === 'events') {
      if (segments[1]) {
        return [
          { label: 'Inici', url: '/events' },
          { label: 'Esdeveniments', url: '/events' },
          { label: `Detall #${segments[1]}` },
        ];
      }
      return [
        { label: 'Inici', url: '/events' },
        { label: 'Esdeveniments' },
      ];
    }

    if (segments[0] === 'gestio') {
      return [
        { label: 'Inici', url: '/events' },
        { label: 'Gestió' },
      ];
    }

    if (segments[0] === 'login') {
      return [
        { label: 'Inici', url: '/events' },
        { label: 'Login' },
      ];
    }

    return [{ label: 'Inici', url: '/events' }];
  });

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/events']);
  }
}
export { AppComponent as App };