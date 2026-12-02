import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { LoginForm } from '../../../shared/models/interfaces';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-frm-login',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormRoot,
    FormField
  ],
  templateUrl: './frm-login.html'
})
export class FrmLogin {
  private readonly srvAuth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly dialogRef = inject(MatDialogRef<FrmLogin>);
  public mostrarError = signal(false);

  objLogin = signal<LoginForm>({
    email: '',
    password: ''
  });

  frmLogin = form(
    this.objLogin,
    (s) => {
      required(s.email, { message: 'El correo es requerido' });
      email(s.email, { message: 'Formato de correo inválido' });
      required(s.password, { message: 'La contraseña es requerida' });
    },
    {
      submission: {
        action: async () => {
          this.login(this.objLogin());
        }
      }
    }
  );

  login(datos: LoginForm): void {
    this.srvAuth.login(datos).subscribe({
      next: (res) => {
        if (res === true) {
          this.dialogRef.close(true);
          this.router.navigate(['/home']);
        } else {
          this.mostrarError.set(true);
        }
      },
      error: () => {
        this.mostrarError.set(true);
      }
    });
  }
}
