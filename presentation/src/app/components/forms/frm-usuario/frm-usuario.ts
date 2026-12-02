import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  email,
  form,
  FormField,
  FormRoot,
  maxLength,
  minLength,
  required,
  validate
} from '@angular/forms/signals';
import { UsuarioInput, UsuarioModel } from '../../../shared/models/usuario-model';

interface UsuarioDialogData {
  title: string;
  data?: UsuarioModel;
  info?: boolean;
}

@Component({
  selector: 'app-frm-usuario',
  imports: [
    MatDialogModule,
    MatDividerModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormRoot,
    FormField
  ],
  templateUrl: './frm-usuario.html'
})
export class FrmUsuario implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<FrmUsuario>);
  public readonly data = inject<UsuarioDialogData>(MAT_DIALOG_DATA);
  readonly isEditing = this.data.data !== undefined;
  readonly isInfo = this.data.info === true;

  objUsuario = signal({
    rol_id: '2',
    nombre: '',
    apellidos: '',
    email: '',
    password: '',
    activo: '1'
  });

  frmUsuario = form(
    this.objUsuario,
    (s) => {
      required(s.nombre, { message: 'El nombre es requerido' });
      minLength(s.nombre, 2, { message: 'Mínimo 2 caracteres' });
      maxLength(s.nombre, 100, { message: 'Máximo 100 caracteres' });

      required(s.apellidos, { message: 'Los apellidos son requeridos' });
      minLength(s.apellidos, 2, { message: 'Mínimo 2 caracteres' });
      maxLength(s.apellidos, 100, { message: 'Máximo 100 caracteres' });

      required(s.email, { message: 'El correo es requerido' });
      email(s.email, { message: 'Formato de correo inválido' });
      maxLength(s.email, 150, { message: 'Máximo 150 caracteres' });

      validate(s.password, (ctx) => {
        const val = ctx.value();
        if (this.isEditing && !val) {
          return null;
        }
        if (!val) {
          return { kind: 'required', message: 'La contraseña es requerida' };
        }
        if (!/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[#$@*!._-])[\s\S]{8,64}$/.test(val)) {
          return {
            kind: 'pattern',
            message: '8-64 caracteres con mayúscula, minúscula, número y símbolo'
          };
        }
        return null;
      });
    },
    {
      submission: {
        action: async () => {
          const v = this.objUsuario();
          const payload: UsuarioInput = {
            rol_id: Number(v.rol_id),
            nombre: v.nombre.trim(),
            apellidos: v.apellidos.trim(),
            email: v.email.trim(),
            activo: Number(v.activo)
          };
          if (v.password) {
            payload.password = v.password;
          }
          this.dialogRef.close(payload);
        }
      }
    }
  );

  ngOnInit(): void {
    if (this.isEditing && this.data.data) {
      this.objUsuario.set({
        rol_id: String(this.data.data.rol_id),
        nombre: this.data.data.nombre,
        apellidos: this.data.data.apellidos,
        email: this.data.data.email,
        password: '',
        activo: String(this.data.data.activo ? 1 : 0)
      });
    }
  }
}
