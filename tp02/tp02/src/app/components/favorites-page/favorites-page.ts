import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { ClearFavorites } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';
import { FavoriteToggle } from '../favorite-toggle/favorite-toggle';

@Component({
  selector: 'app-favorites-page',
  standalone: true,
  imports: [FavoriteToggle],
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoritesPage {
  private readonly store = inject(Store);

  readonly favorites = this.store.selectSignal(FavoritesState.items);

  clearFavorites(): void {
    if (window.confirm('Voulez-vous vraiment vider tous vos favoris ?')) {
      this.store.dispatch(new ClearFavorites());
    }
  }
}
