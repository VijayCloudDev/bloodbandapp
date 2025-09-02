import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule
  ],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  forgotPasswordForm: FormGroup;
  isLoading = false;
  submitted = false;
  emailSent = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.forgotPasswordForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        this.emailSent = true;
      }, 2000);
    } else {
      this.errorMessage = 'Please enter a valid email address.';
    }
  }

  getErrorMessage(): string {
    const emailCtrl = this.forgotPasswordForm.get('email');
    if (emailCtrl?.hasError('required')) {
      return 'Email is required';
    }
    if (emailCtrl?.hasError('email')) {
      return 'Please enter a valid email address';
    }
    return '';
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
