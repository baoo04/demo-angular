import { FORM_ERRORS } from '../../share/modals/validate/error';
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/login.model';
import { EMAIL_PATTERN, PASSWORD_PATTERN } from '../../share/modals/validate/regex';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {}

  public loading = false;
  public errorMessage = '';
  public formErrors = FORM_ERRORS;
  public loginForm!: FormGroup;

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', Validators.compose([Validators.required, Validators.email])],
      password: ['', Validators.compose([Validators.required, Validators.minLength(6)])],
    });
  }

  onSubmit = async () => {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value as LoginRequest).subscribe({
      next: (res) => {
        console.log('Login success:', res);
        this.router.navigate(['/posts']);
      },
      error: () => {
        this.errorMessage = 'Email or password is incorrect';
        this.loading = false;
      },
    });
  };
}
