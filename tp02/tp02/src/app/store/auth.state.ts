// Ex05
import { Selector, State, Action, StateContext } from '@ngxs/store';
import { AuthStateModel, UserProfile } from '../models/auth-state.model';
import { Login, Logout } from './auth.actions';

@State<AuthStateModel>({
  name: 'auth',
  defaults: {
    user: null,
    isAuthenticated: false,
  },
})
export class AuthState {
  @Selector()
  static user(state: AuthStateModel): UserProfile | null {
    return state.user;
  }

  @Selector()
  static isAuthenticated(state: AuthStateModel): boolean {
    return state.isAuthenticated;
  }

  @Selector()
  static username(state: AuthStateModel): string | null {
    return state.user?.nom ?? null;
  }

  @Action(Login)
  login(ctx: StateContext<AuthStateModel>, action: Login): void {
    ctx.patchState({
      user: {
        id: 1,
        email: action.payload.email,
        nom: action.payload.nom,
        role: 'utilisateur',
      },
      isAuthenticated: true,
    });
  }

  @Action(Logout)
  logout(ctx: StateContext<AuthStateModel>): void {
    ctx.setState({
      user: null,
      isAuthenticated: false,
    });
  }
}
// /Ex05
