import { TestBed } from '@angular/core/testing';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { provideStore, Store } from '@ngxs/store';
import { Pollution } from '../../../models/pollution';
import {
  AddFavorite,
  ClearFavorites,
  RemoveFavorite,
  ToggleFavorite,
} from './favorites.actions';
import { FavoritesState } from './favorites.state';

const pollution: Pollution = {
  id: 1,
  niveau: 2,
  titre: 'Déchet sur la berge',
  type: 'Plastique',
  description: 'Un sac près de la rivière.',
  date: '2026-12-03',
  lieu: 'La rivière',
  latitude: null,
  longitude: null,
  photo: '',
};

describe('FavoritesState', () => {
  let store: Store;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideStore([FavoritesState])],
    });
    store = TestBed.inject(Store);
  });

  it('adds favorites immutably without duplicate IDs', () => {
    const initialItems = store.selectSnapshot(FavoritesState.items);
    store.dispatch(new AddFavorite(pollution));
    store.dispatch(new AddFavorite({ ...pollution, titre: 'Version dupliquée' }));

    expect(store.selectSnapshot(FavoritesState.items)).toEqual([pollution]);
    expect(store.selectSnapshot(FavoritesState.items)).not.toBe(initialItems);
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(1);
  });

  it('toggles and removes a favorite using a string ID', () => {
    store.dispatch(new ToggleFavorite(pollution));
    expect(store.selectSnapshot(FavoritesState.items)).toEqual([pollution]);

    store.dispatch(new RemoveFavorite('1'));
    expect(store.selectSnapshot(FavoritesState.items)).toEqual([]);
    store.dispatch(new ToggleFavorite(pollution));
    store.dispatch(new ToggleFavorite(pollution));
    expect(store.selectSnapshot(FavoritesState.items)).toEqual([]);
  });

  it('clears every favorite', () => {
    store.dispatch(new AddFavorite(pollution));
    store.dispatch(new AddFavorite({ ...pollution, id: 2 }));

    store.dispatch(new ClearFavorites());

    expect(store.selectSnapshot(FavoritesState.items)).toEqual([]);
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(0);
  });
});

describe('FavoritesState persistence', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('restores favorites saved in localStorage', () => {
    localStorage.setItem('favorites', JSON.stringify({ items: [pollution] }));
    TestBed.configureTestingModule({
      providers: [
        provideStore([FavoritesState], withNgxsStoragePlugin({ keys: ['favorites'] })),
      ],
    });

    const store = TestBed.inject(Store);

    expect(store.selectSnapshot(FavoritesState.items)).toEqual([pollution]);
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(1);
  });
});
