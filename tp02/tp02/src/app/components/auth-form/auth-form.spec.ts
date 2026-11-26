import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngxs/store';
import { AuthForm } from './auth-form';
import { AuthState } from '../../store/auth.state';

@Component({
  standalone: true,
  template: '',
})
class DashboardStub {}

describe('AuthForm', () => {
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthForm],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'dashboard', component: DashboardStub }]),
        provideStore([AuthState]),
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('logs in with a mock profile and redirects to the dashboard', async () => {
    const fixture = TestBed.createComponent(AuthForm);
    const component = fixture.componentInstance;

    component.form.setValue({
      name: '',
      email: 'pollueur@example.com',
      password: 'motdepasse',
    });
    component.submit();

    httpTesting.expectNone((req) => req.url.endsWith('/users/login'));

    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/dashboard');
    const store = TestBed.inject(Store);
    expect(store.selectSnapshot(AuthState.isAuthenticated)).toBe(true);
    expect(store.selectSnapshot(AuthState.username)).toBe('pollueur');
  });

  it('requires a name and a long password when switching to signup', () => {
    const fixture = TestBed.createComponent(AuthForm);
    const component = fixture.componentInstance;

    component.changerMode();
    component.form.setValue({
      name: '',
      email: 'pollueur@example.com',
      password: 'court',
    });

    expect(component.form.invalid).toBe(true);
    httpTesting.expectNone((req) => req.url.endsWith('/users/login'));
  });
});
