import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="login-box">
      <h1>Iniciar sessió</h1>
      <form (ngSubmit)="onSubmit()">
        <label>
          Usuari
          <input type="email" name="username" [(ngModel)]="username" required />
        </label>
        <label>
          Contrasenya
          <input type="password" name="password" [(ngModel)]="password" required />
        </label>
        <button type="submit">Entrar</button>
      </form>
      @if (errorMessage()) {
        <p role="alert">{{ errorMessage() }}</p>
      }
    </section>
  `,
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  username = '';
  password = '';
  readonly errorMessage = signal<string | null>(null);

  onSubmit(): void {
    const ok = this.authService.login(this.username, this.password);
    if (!ok) {
      this.errorMessage.set('Credencials incorrectes. Revisa usuari i contrasenya.');
      return;
    }

    this.errorMessage.set(null);
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/gestio';
    this.router.navigateByUrl(returnUrl);
  }
}
