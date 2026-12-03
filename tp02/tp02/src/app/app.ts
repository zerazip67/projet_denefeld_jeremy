import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
// Ex05
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { Logout } from './store/auth.actions';
import { AuthState } from './store/auth.state';
import { FavoritesState } from './core/states/favorites/favorites.state';
// /Ex05

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Ex05
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  readonly isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  readonly username = this.store.selectSignal(AuthState.username);
  readonly favoritesCount = this.store.selectSignal(FavoritesState.countFavorites);

  logout(): void {
    this.store.dispatch(new Logout());
    void this.router.navigateByUrl('/auth');
  }
  // /Ex05
}
