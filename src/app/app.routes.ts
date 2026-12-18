import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  {
    path: 'events',
    loadComponent: () =>
      import('./components/cooking-list/cooking-list.component').then(
        (m) => m.CookingListComponent
      ),
  },
  {
    path: 'events/:id',
    loadComponent: () =>
      import('./pages/event-detail/event-detail.component').then(
        (m) => m.EventDetailComponent
      ),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'gestio',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/gestio/gestio.routes').then((m) => m.GESTIO_ROUTES),
  },
  { path: '**', redirectTo: 'events' },
];