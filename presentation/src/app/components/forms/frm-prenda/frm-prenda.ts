import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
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
import { GENEROS, GeneroPrenda, PrendaInput, PrendaModel } from '../../../shared/models/prenda-model';
import { HardwareService } from '../../../shared/services/hardware.service';

interface PrendaDialogData {
  title: string;
  data?: PrendaModel;
  info?: boolean;
}

@Component({
  selector: 'app-frm-prenda',
  imports: [
    MatDialogModule,
    MatDividerModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    FormRoot,
    FormField
  ],
  templateUrl: './frm-prenda.html'
})
export class FrmPrenda implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<FrmPrenda>);
  private readonly srvHardware = inject(HardwareService);
  public readonly data = inject<PrendaDialogData>(MAT_DIALOG_DATA);
  readonly isEditing = this.data.data !== undefined;
  readonly isInfo = this.data.info === true;
  readonly generos = GENEROS;
  fotoPreview = signal<string | null>(null);

  objPrenda = signal({
    categoria_id: 1,
    codigo_estilo: '',
    nombre: '',
    marca: '',
    genero: 'Unisex' as GeneroPrenda,
    precio_costo: 0,
    precio_venta: 0,
    descripcion: '',
    imagen_url: ''
  });

  frmPrenda = form(
    this.objPrenda,
    (s) => {
      validate(s.categoria_id, (ctx) => {
        const n = Number(ctx.value());
        return Number.isInteger(n) && n > 0
          ? null
          : { kind: 'invalid', message: 'Categoría inválida (entero positivo)' };
      });

      required(s.codigo_estilo, { message: 'Código de estilo requerido' });
      minLength(s.codigo_estilo, 2, { message: 'Mínimo 2 caracteres' });
      maxLength(s.codigo_estilo, 40, { message: 'Máximo 40 caracteres' });
      validate(s.codigo_estilo, (ctx) => {
        const val = ctx.value();
        return !val || /^[A-Za-z0-9\-_]+$/.test(val)
          ? null
          : { kind: 'pattern', message: 'Solo letras, números, - y _' };
      });

      required(s.nombre, { message: 'El nombre es requerido' });
      minLength(s.nombre, 3, { message: 'Mínimo 3 caracteres' });
      maxLength(s.nombre, 150, { message: 'Máximo 150 caracteres' });

      validate(s.precio_costo, (ctx) => {
        const n = Number(ctx.value());
        return !Number.isNaN(n) && n >= 0 ? null : { kind: 'min', message: 'Debe ser >= 0' };
      });

      validate(s.precio_venta, (ctx) => {
        const venta = Number(ctx.value());
        const costo = Number(this.objPrenda().precio_costo);
        if (Number.isNaN(venta) || venta < 0) {
          return { kind: 'min', message: 'Debe ser >= 0' };
        }
        if (venta <= costo) {
          return { kind: 'margin', message: 'El precio de venta debe ser mayor al costo' };
        }
        return null;
      });
    },
    {
      submission: {
        action: async () => {
          const v = this.objPrenda();
          const payload: PrendaInput = {
            categoria_id: Number(v.categoria_id),
            codigo_estilo: v.codigo_estilo.trim(),
            nombre: v.nombre.trim(),
            marca: v.marca.trim() || null,
            genero: v.genero,
            precio_costo: Number(v.precio_costo),
            precio_venta: Number(v.precio_venta),
            descripcion: v.descripcion.trim() || null,
            imagen_url: v.imagen_url.trim() || null
          };
          this.dialogRef.close(payload);
        }
      }
    }
  );

  async onTomarFoto(): Promise<void> {
    const dataUrl = await this.srvHardware.tomarFotoPrenda();
    if (dataUrl) {
      this.fotoPreview.set(dataUrl);
      const codigo = this.objPrenda().codigo_estilo.trim() || 'prenda';
      const refLocal = `local://fotos/${codigo}.jpg`;
      localStorage.setItem(refLocal, dataUrl);
      this.objPrenda.update((p) => ({ ...p, imagen_url: refLocal }));
    }
  }

  ngOnInit(): void {
    if (this.isEditing && this.data.data) {
      const imgUrl = this.data.data.imagen_url ?? '';
      if (imgUrl.startsWith('local://')) {
        this.fotoPreview.set(localStorage.getItem(imgUrl));
      } else if (imgUrl) {
        this.fotoPreview.set(imgUrl);
      }
      this.objPrenda.set({
        categoria_id: Number(this.data.data.categoria_id),
        codigo_estilo: this.data.data.codigo_estilo,
        nombre: this.data.data.nombre,
        marca: this.data.data.marca ?? '',
        genero: this.data.data.genero,
        precio_costo: Number(this.data.data.precio_costo),
        precio_venta: Number(this.data.data.precio_venta),
        descripcion: this.data.data.descripcion ?? '',
        imagen_url: imgUrl
      });
    }
  }
}
