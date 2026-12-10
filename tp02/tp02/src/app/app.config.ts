import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
// Ex05
import { provideStore } from '@ngxs/store';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { AuthState } from './store/auth.state';
import { FavoritesState } from './core/states/favorites/favorites.state';
// /Ex05

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    // Ex05
    provideStore(
      [AuthState, FavoritesState],
      withNgxsStoragePlugin({ keys: ['auth', 'favorites'] }),
    ),
    // /Ex05
  ],
};
