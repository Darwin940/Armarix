import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  form,
  FormField,
  FormRoot,
  maxLength,
  minLength,
  required,
  validate
} from '@angular/forms/signals';
import { InventarioInput, InventarioModel } from '../../../shared/models/inventario-model';

interface InventarioDialogData {
  title: string;
  data?: InventarioModel;
  info?: boolean;
}

@Component({
  selector: 'app-frm-inventario',
  imports: [
    MatDialogModule,
    MatDividerModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormRoot,
    FormField
  ],
  templateUrl: './frm-inventario.html'
})
export class FrmInventario implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<FrmInventario>);
  public readonly data = inject<InventarioDialogData>(MAT_DIALOG_DATA);
  readonly isEditing = this.data.data !== undefined;
  readonly isInfo = this.data.info === true;

  objInventario = signal({
    prenda_id: 1,
    sku: '',
    codigo_barras: '',
    talla: '',
    color: '',
    stock_actual: 0,
    stock_minimo: 5,
    ubicacion: ''
  });

  frmInventario = form(
    this.objInventario,
    (s) => {
      validate(s.prenda_id, (ctx) => {
        const n = Number(ctx.value());
        return Number.isInteger(n) && n > 0
          ? null
          : { kind: 'invalid', message: 'ID de prenda inválido' };
      });

      required(s.sku, { message: 'SKU requerido' });
      minLength(s.sku, 2, { message: 'Mínimo 2 caracteres' });
      maxLength(s.sku, 50, { message: 'Máximo 50 caracteres' });
      validate(s.sku, (ctx) => {
        const val = ctx.value();
        return !val || /^[A-Za-z0-9\-_]+$/.test(val)
          ? null
          : { kind: 'pattern', message: 'Solo letras, números, - y _' };
      });

      required(s.codigo_barras, { message: 'Código de barras requerido' });
      minLength(s.codigo_barras, 3, { message: 'Mínimo 3 caracteres' });
      maxLength(s.codigo_barras, 50, { message: 'Máximo 50 caracteres' });

      required(s.talla, { message: 'Talla requerida' });
      maxLength(s.talla, 10, { message: 'Máximo 10 caracteres' });

      required(s.color, { message: 'Color requerido' });
      minLength(s.color, 2, { message: 'Mínimo 2 caracteres' });
      maxLength(s.color, 40, { message: 'Máximo 40 caracteres' });

      validate(s.stock_actual, (ctx) => {
        const n = Number(ctx.value());
        return Number.isInteger(n) && n >= 0 ? null : { kind: 'min', message: 'Entero >= 0' };
      });

      validate(s.stock_minimo, (ctx) => {
        const n = Number(ctx.value());
        return Number.isInteger(n) && n >= 0 ? null : { kind: 'min', message: 'Entero >= 0' };
      });
    },
    {
      submission: {
        action: async () => {
          const v = this.objInventario();
          const payload: InventarioInput = {
            prenda_id: Number(v.prenda_id),
            sku: v.sku.trim(),
            codigo_barras: v.codigo_barras.trim(),
            talla: v.talla.trim(),
            color: v.color.trim(),
            stock_actual: Number(v.stock_actual),
            stock_minimo: Number(v.stock_minimo),
            ubicacion: v.ubicacion.trim() || null
          };
          this.dialogRef.close(payload);
        }
      }
    }
  );

  ngOnInit(): void {
    if (this.isEditing && this.data.data) {
      this.objInventario.set({
        prenda_id: Number(this.data.data.prenda_id),
        sku: this.data.data.sku,
        codigo_barras: this.data.data.codigo_barras,
        talla: this.data.data.talla,
        color: this.data.data.color,
        stock_actual: Number(this.data.data.stock_actual),
        stock_minimo: Number(this.data.data.stock_minimo),
        ubicacion: this.data.data.ubicacion ?? ''
      });
    }
  }
}
