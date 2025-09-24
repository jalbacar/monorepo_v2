import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService, validateEmail } from 'shared-lib';

@Component({
  selector: 'app-login',
  template: `
    <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="login-form">
      <h2 style="text-align: center; margin-bottom: 2rem; color: #333;">Iniciar Sesión</h2>
      
      <div class="form-group">
        <label for="email">Email:</label>
        <input 
          id="email" 
          type="email" 
          formControlName="email"
          [class.error]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched"
        >
        <div *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched" class="error">
          Email es requerido y debe ser válido
        </div>
      </div>

      <div class="form-group">
        <label for="password">Contraseña:</label>
        <input 
          id="password" 
          type="password" 
          formControlName="password"
          [class.error]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
        >
        <div *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched" class="error">
          Contraseña es requerida
        </div>
      </div>

      <button 
        type="submit" 
        class="btn" 
        [disabled]="loginForm.invalid || loading"
      >
        {{ loading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
      </button>

      <div *ngIf="errorMessage" class="error" style="text-align: center; margin-top: 1rem;">
        {{ errorMessage }}
      </div>

      <div *ngIf="successMessage" class="success" style="text-align: center; margin-top: 1rem;">
        {{ successMessage }}
      </div>

      <div style="margin-top: 1rem; text-align: center; font-size: 0.9rem; color: #666;">
        <p>Usuarios de prueba:</p>
        <p>admin&#64;test.com / password123</p>
        <p>user&#64;test.com / password123</p>
      </div>
    </form>
  `
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, this.emailValidator]],
      password: ['', Validators.required]
    });
  }

  emailValidator(control: any) {
    const email = control.value;
    if (email && !validateEmail(email)) {
      return { invalidEmail: true };
    }
    return null;
  }

  async onSubmit() {
    if (this.loginForm.valid) {
      this.loading = true;
      this.errorMessage = '';
      this.successMessage = '';

      try {
        const credentials = this.loginForm.value;
        const response = await AuthService.login(credentials);

        if (response.success) {
          this.successMessage = `¡Bienvenido ${response.user?.name}!`;
          // Redirect to dashboard or emit event
          setTimeout(() => {
            window.location.href = 'http://localhost:3001'; // Dashboard URL
          }, 2000);
        } else {
          this.errorMessage = response.message || 'Error al iniciar sesión';
        }
      } catch (error) {
        this.errorMessage = 'Error de conexión';
      } finally {
        this.loading = false;
      }
    }
  }
}