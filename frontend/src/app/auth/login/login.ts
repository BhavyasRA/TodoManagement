import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  loginForm: FormGroup;
  message = '';
  error = '';
  success = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      identifier: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  login() {

    this.message = '';
    this.error = '';

    if (this.loginForm.invalid) return;

    const data = this.loginForm.value;

    this.authService.login(data).subscribe({
      next: (res: any) => {

        console.log('LOGIN RESPONSE:', res);

        // ✅ correct backend mapping
        const token = res.data.accessToken;
        const user = res.data.user;

        // store token
        this.authService.setToken(token);

        // store user (optional but useful for sidebar/profile)
        localStorage.setItem('user', JSON.stringify(user));

        this.success = true;
        this.message = res.message;

        // navigate to dashboard
        this.router.navigate(['/app/todos']);
      },

      error: (err) => {
        console.log(err);
        this.error = 'Login failed';
        this.success = false;
      }
    });
  }
}