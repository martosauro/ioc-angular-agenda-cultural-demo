import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _currentUser = signal<string | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  login(username: string, password: string): boolean {
    const cleanUser = username.trim().toLowerCase();
    if (cleanUser === 'alumne@ioc.cat' && password === 'eac4-2026') {
      this._currentUser.set(cleanUser);
      return true;
    }
    return false;
  }

  logout(): void {
    this._currentUser.set(null);
  }
}
