import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Pollution } from '../../../models/pollution';
import {
  AddFavorite,
  ClearFavorites,
  RemoveFavorite,
  ToggleFavorite,
} from './favorites.actions';

export interface FavoritesStateModel {
  items: Pollution[];
}

@State<FavoritesStateModel>({
  name: 'favorites',
  defaults: {
    items: [],
  },
})
export class FavoritesState {
  @Selector()
  static items(state: FavoritesStateModel): Pollution[] {
    return state.items;
  }

  @Selector()
  static countFavorites(state: FavoritesStateModel): number {
    return state.items.length;
  }

  @Action(AddFavorite)
  addFavorite(ctx: StateContext<FavoritesStateModel>, action: AddFavorite): void {
    const items = ctx.getState().items;
    if (items.some((item) => String(item.id) === String(action.pollution.id))) {
      return;
    }

    ctx.patchState({ items: [...items, action.pollution] });
  }

  @Action(RemoveFavorite)
  removeFavorite(ctx: StateContext<FavoritesStateModel>, action: RemoveFavorite): void {
    ctx.patchState({
      items: ctx
        .getState()
        .items.filter((item) => String(item.id) !== String(action.pollutionId)),
    });
  }

  @Action(ClearFavorites)
  clearFavorites(ctx: StateContext<FavoritesStateModel>): void {
    ctx.patchState({ items: [] });
  }

  @Action(ToggleFavorite)
  toggleFavorite(ctx: StateContext<FavoritesStateModel>, action: ToggleFavorite): void {
    const items = ctx.getState().items;
    const isFavorite = items.some(
      (item) => String(item.id) === String(action.pollution.id),
    );
    ctx.patchState({
      items: isFavorite
        ? items.filter((item) => String(item.id) !== String(action.pollution.id))
        : [...items, action.pollution],
    });
  }
}
