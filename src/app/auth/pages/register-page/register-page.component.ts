import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@auth/services/auth.service';

@Component({
  selector: 'app-register-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register-page.component.html',
})
export class RegisterPageComponent {
  fb = inject(FormBuilder);
  hasError = signal(false);
  isSuccess = signal(false);
  isPosting = signal(false);
  router = inject(Router);

  authService = inject(AuthService);

  registerForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit() {
    if (
      this.registerForm.invalid ||
      this.registerForm.value.password !==
        this.registerForm.value.confirmPassword
    ) {
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000);
      return;
    }

    const { fullName, email, password, confirmPassword } =
      this.registerForm.value;

    // if (password !== confirmPassword) {
    //   this.hasError.set(true);
    //   setTimeout(() => {
    //     this.hasError.set(false);
    //   }, 2000);
    //   return;
    // }

    this.authService.register(fullName!, email!, password!).subscribe({
      next: (isAuthenticated) => {
        if (isAuthenticated) {
          this.isSuccess.set(true);
          setTimeout(() => {
            this.isSuccess.set(false);
            this.router.navigateByUrl('/auth/login');
          }, 2000);

          return;
        }

        this.hasError.set(true);
        setTimeout(() => {
          this.hasError.set(false);
        }, 2000);
      },
    });
  }
}
