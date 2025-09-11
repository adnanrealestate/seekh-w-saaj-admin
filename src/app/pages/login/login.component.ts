import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  name = '';
  password = '';

  constructor(private formBuilder: FormBuilder, private router: Router) {
    this.loginForm = this.formBuilder.group({
      userId: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      keepSignedIn: [false]
    });
  }

  get f() { return this.loginForm.controls; }

  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      if (this.f['userId'].errors) {
        this.highlightError('userId');
      }
      if (this.f['password'].errors) {
        this.highlightError('password');
      }
      return;
    }

    const { userId, password } = this.loginForm.value;
    if (userId === 'admin' && password === '123456') {
      this.router.navigateByUrl('/pages/devices/main');
    } else {
      this.highlightError('userId');
      this.highlightError('password');
    }
  }

  // Focus handlers
  onInputFocus(event: Event) {
    const input = event.target as HTMLInputElement;
    input.parentElement?.classList.add('focused');
  }

  onInputBlur(event: Event) {
    const input = event.target as HTMLInputElement;
    input.parentElement?.classList.remove('focused');
    if (input.classList.contains('error')) {
      input.classList.remove('error', 'border-red-500');
      input.classList.add('border-gray-300');
    }
  }

  // Button press handlers
  onButtonPress(event: Event) {
    const button = event.target as HTMLButtonElement;
    button.style.transform = 'scale(0.98)';
  }

  onButtonRelease(event: Event) {
    const button = event.target as HTMLButtonElement;
    button.style.transform = 'scale(1)';
  }

  // Error highlighting
  highlightError(inputId: string) {
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) {
      input.classList.add('error', 'border-red-500');
      input.classList.remove('border-gray-300');
      input.focus();
    }
  }

  // Duplicate handlers (removing redundancy)
  handleInputFocus(event: Event) {
    this.onInputFocus(event);
  }

  handleInputBlur(event: Event) {
    this.onInputBlur(event);
  }

  handleButtonPress(event: Event) {
    this.onButtonPress(event);
  }

  handleButtonRelease(event: Event) {
    this.onButtonRelease(event);
  }
}