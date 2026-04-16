import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {

  signupForm: FormGroup;
  message = '';
  error = '';
  success = false;

  constructor(private fb: FormBuilder, private authService: AuthService) {

    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      phone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  signup() {

    this.message = '';
    this.error = '';

    if (this.signupForm.invalid) return;

    const data = this.signupForm.value;

    this.authService.signup(data).subscribe({
      next: (res: any) => {
        console.log('Signup success', res);
        this.success = true;
        this.message = 'Signup successful';
      },
      error: (err) => {
        console.log(err);
        this.error = 'Signup failed';
        this.success = false;
      }
    });
  }
}