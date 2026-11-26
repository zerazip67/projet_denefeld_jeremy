import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthState } from '../store/auth.state';

export const authGuard: CanActivateFn = (_route, state) => {
  const store = inject(Store);
  const router = inject(Router);

  return (
    store.selectSnapshot(AuthState.isAuthenticated) ||
    router.createUrlTree(['/auth'], {
      queryParams: { returnUrl: state.url },
    })
  );
};

export const guestGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.selectSnapshot(AuthState.isAuthenticated)
    ? router.createUrlTree(['/dashboard'])
    : true;
};
