import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { Pollution } from '../../models/pollution';
import { ToggleFavorite } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';

@Component({
  selector: 'app-favorite-toggle',
  standalone: true,
  templateUrl: './favorite-toggle.html',
  styleUrl: './favorite-toggle.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoriteToggle {
  @Input({ required: true }) pollution!: Pollution;

  private readonly store = inject(Store);
  private readonly favoriteItems = this.store.selectSignal(FavoritesState.items);

  get isFavorite(): boolean {
    return this.favoriteItems().some(
      (item) => String(item.id) === String(this.pollution.id),
    );
  }

  toggle(): void {
    this.store.dispatch(new ToggleFavorite(this.pollution));
  }
}
