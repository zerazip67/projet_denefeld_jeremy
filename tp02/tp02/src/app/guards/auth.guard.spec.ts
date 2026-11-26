import { Component } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngxs/store';
import { authGuard, guestGuard } from './auth.guard';
import { AuthState } from '../store/auth.state';
import { Login } from '../store/auth.actions';

@Component({
  standalone: true,
  template: '',
})
class RouteStub {}

describe('authentication guards', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideStore([AuthState]),
        provideRouter([
          { path: 'auth', component: RouteStub, canActivate: [guestGuard] },
          { path: 'dashboard', component: RouteStub, canActivate: [authGuard] },
        ]),
      ],
    }).compileComponents();
  });

  it('redirects guests to authentication and preserves their destination', async () => {
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/dashboard');

    expect(router.url).toBe('/auth?returnUrl=%2Fdashboard');
  });

  it('redirects authenticated users away from the authentication page', async () => {
    TestBed.inject(Store).dispatch(
      new Login({ email: 'pollueur@example.com', nom: 'Pollueur' }),
    );
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/auth');

    expect(router.url).toBe('/dashboard');
  });
});
