import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
// Ex05
import { Store } from '@ngxs/store';
import { Login } from '../../store/auth.actions';
// /Ex05
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-auth-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './auth-form.html',
  styleUrl: './auth-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthForm {
  private readonly formBuilder = inject(FormBuilder);
  private readonly userService = inject(UserService);
  // Ex05
  private readonly store = inject(Store);
  // /Ex05
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly changeDetector = inject(ChangeDetectorRef);

  mode: 'login' | 'signup' = 'login';
  loading = false;
  errorMessage = '';

  readonly form = this.formBuilder.nonNullable.group({
    name: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  changerMode(): void {
    if (this.loading) {
      return;
    }

    this.mode = this.mode === 'login' ? 'signup' : 'login';
    this.form.controls.name.setValidators(
      this.mode === 'signup' ? Validators.required : null,
    );
    this.form.controls.password.setValidators(
      this.mode === 'signup'
        ? [Validators.required, Validators.minLength(8)]
        : Validators.required,
    );
    this.form.reset();
    this.form.controls.name.updateValueAndValidity();
    this.form.controls.password.updateValueAndValidity();
    this.errorMessage = '';
  }

  submit(): void {
    this.form.markAllAsTouched();
    this.errorMessage = '';

    if (this.form.invalid || this.loading) {
      return;
    }

    this.loading = true;
    const { name, email, password } = this.form.getRawValue();
    // Ex05
    if (this.mode === 'login') {
      this.store.dispatch(
        new Login({
          email,
          nom: email.split('@')[0] || 'Utilisateur',
        }),
      );
      this.finishLogin();
      return;
    }
    // /Ex05

    this.userService.create({ name, email, password }).subscribe({
      next: () => {
        // Ex05
        this.store.dispatch(new Login({ email, nom: name }));
        this.finishLogin();
        // /Ex05
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage =
          typeof error.error?.message === 'string'
            ? error.error.message
            : `${this.mode === 'login' ? 'La connexion' : "L'inscription"} a échoué (HTTP ${error.status || 'inconnu'}).`;
        this.changeDetector.markForCheck();
      },
    });
  }

  // Ex05
  private finishLogin(): void {
    this.loading = false;
    this.form.reset();
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    const destination =
      returnUrl?.startsWith('/') && !returnUrl.startsWith('//')
        ? returnUrl
        : '/dashboard';
    void this.router.navigateByUrl(destination);
  }
  // /Ex05
}
