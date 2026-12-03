import { TestBed } from '@angular/core/testing';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { provideStore, Store } from '@ngxs/store';
import { AuthState } from './auth.state';
import { Login, Logout } from './auth.actions';

describe('AuthState', () => {
  let store: Store;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideStore([AuthState])],
    });
    store = TestBed.inject(Store);
  });

  it('stores the mock profile on login and resets it on logout', () => {
    store.dispatch(new Login({ email: 'test@example.com', nom: 'Test' }));

    expect(store.selectSnapshot(AuthState.user)).toEqual({
      id: 1,
      email: 'test@example.com',
      nom: 'Test',
      role: 'utilisateur',
    });
    expect(store.selectSnapshot(AuthState.isAuthenticated)).toBe(true);
    expect(store.selectSnapshot(AuthState.username)).toBe('Test');

    store.dispatch(new Logout());

    expect(store.selectSnapshot(AuthState.user)).toBeNull();
    expect(store.selectSnapshot(AuthState.isAuthenticated)).toBe(false);
    expect(store.selectSnapshot(AuthState.username)).toBeNull();
  });
});

describe('AuthState storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('restores the auth state from localStorage', () => {
    localStorage.setItem(
      'auth',
      JSON.stringify({
        user: {
          id: 7,
          email: 'persisted@example.com',
          nom: 'Persisted',
          role: 'utilisateur',
        },
        isAuthenticated: true,
      }),
    );
    TestBed.configureTestingModule({
      providers: [
        provideStore([AuthState], withNgxsStoragePlugin({ keys: ['auth'] })),
      ],
    });

    const store = TestBed.inject(Store);

    expect(store.selectSnapshot(AuthState.username)).toBe('Persisted');
    expect(store.selectSnapshot(AuthState.isAuthenticated)).toBe(true);
  });
});
