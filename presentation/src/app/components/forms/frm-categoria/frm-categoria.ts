import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { form, FormField, FormRoot, maxLength, minLength, required } from '@angular/forms/signals';
import { CategoriaInput, CategoriaModel } from '../../../shared/models/categoria-model';

interface CategoriaDialogData {
  title: string;
  data?: CategoriaModel;
  info?: boolean;
}

@Component({
  selector: 'app-frm-categoria',
  imports: [
    MatDialogModule,
    MatDividerModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormRoot,
    FormField
  ],
  templateUrl: './frm-categoria.html'
})
export class FrmCategoria implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<FrmCategoria>);
  public readonly data = inject<CategoriaDialogData>(MAT_DIALOG_DATA);
  readonly isEditing = this.data.data !== undefined;
  readonly isInfo = this.data.info === true;

  objCategoria = signal({
    nombre: '',
    descripcion: ''
  });

  frmCategoria = form(
    this.objCategoria,
    (s) => {
      required(s.nombre, { message: 'El nombre es requerido' });
      minLength(s.nombre, 2, { message: 'Mínimo 2 caracteres' });
      maxLength(s.nombre, 80, { message: 'Máximo 80 caracteres' });
      maxLength(s.descripcion, 255, { message: 'Máximo 255 caracteres' });
    },
    {
      submission: {
        action: async () => {
          const v = this.objCategoria();
          const payload: CategoriaInput = {
            nombre: v.nombre.trim(),
            descripcion: v.descripcion.trim() || null
          };
          this.dialogRef.close(payload);
        }
      }
    }
  );

  ngOnInit(): void {
    if (this.isEditing && this.data.data) {
      this.objCategoria.set({
        nombre: this.data.data.nombre,
        descripcion: this.data.data.descripcion ?? ''
      });
    }
  }
}
