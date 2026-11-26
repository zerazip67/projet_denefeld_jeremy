import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { Logout } from './store/auth.actions';
import { AuthState } from './store/auth.state';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  readonly isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  readonly username = this.store.selectSignal(AuthState.username);

  logout(): void {
    this.store.dispatch(new Logout());
    void this.router.navigateByUrl('/auth');
  }
}
