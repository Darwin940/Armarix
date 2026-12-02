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
import {
  ESTADOS_ENVIO,
  EstadoEnvio,
  EnvioInput,
  EnvioModel
} from '../../../shared/models/envio-model';

interface EnvioDialogData {
  title: string;
  data?: EnvioModel;
  info?: boolean;
}

const DATETIME_REGEX = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;

@Component({
  selector: 'app-frm-envio',
  imports: [
    MatDialogModule,
    MatDividerModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormRoot,
    FormField
  ],
  templateUrl: './frm-envio.html'
})
export class FrmEnvio implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<FrmEnvio>);
  public readonly data = inject<EnvioDialogData>(MAT_DIALOG_DATA);
  readonly isEditing = this.data.data !== undefined;
  readonly isInfo = this.data.info === true;
  readonly estados = ESTADOS_ENVIO;

  objEnvio = signal({
    guia_rastreo: '',
    destinatario: '',
    telefono: '',
    direccion_destino: '',
    estado: 'En_Preparacion' as EstadoEnvio,
    fecha_estimada_entrega: '',
    fecha_entrega: ''
  });

  frmEnvio = form(
    this.objEnvio,
    (s) => {
      required(s.guia_rastreo, { message: 'Guía de rastreo requerida' });
      minLength(s.guia_rastreo, 3, { message: 'Mínimo 3 caracteres' });
      maxLength(s.guia_rastreo, 40, { message: 'Máximo 40 caracteres' });
      validate(s.guia_rastreo, (ctx) => {
        const val = ctx.value();
        return !val || /^[A-Za-z0-9\-_]+$/.test(val)
          ? null
          : { kind: 'pattern', message: 'Solo letras, números, - y _' };
      });

      required(s.destinatario, { message: 'Destinatario requerido' });
      minLength(s.destinatario, 3, { message: 'Mínimo 3 caracteres' });
      maxLength(s.destinatario, 150, { message: 'Máximo 150 caracteres' });

      validate(s.telefono, (ctx) => {
        const val = ctx.value();
        return !val || /^[0-9+\-\s()]{8,30}$/.test(val)
          ? null
          : { kind: 'pattern', message: 'Teléfono inválido (8-30 caracteres)' };
      });

      required(s.direccion_destino, { message: 'Dirección requerida' });
      minLength(s.direccion_destino, 5, { message: 'Mínimo 5 caracteres' });
      maxLength(s.direccion_destino, 255, { message: 'Máximo 255 caracteres' });

      validate(s.fecha_estimada_entrega, (ctx) => {
        const val = ctx.value();
        return !val || DATETIME_REGEX.test(val)
          ? null
          : { kind: 'pattern', message: 'Formato: YYYY-MM-DD HH:MM:SS' };
      });

      validate(s.fecha_entrega, (ctx) => {
        const val = ctx.value();
        return !val || DATETIME_REGEX.test(val)
          ? null
          : { kind: 'pattern', message: 'Formato: YYYY-MM-DD HH:MM:SS' };
      });
    },
    {
      submission: {
        action: async () => {
          const v = this.objEnvio();
          const payload: EnvioInput = {
            guia_rastreo: v.guia_rastreo.trim(),
            destinatario: v.destinatario.trim(),
            telefono: v.telefono.trim() || null,
            direccion_destino: v.direccion_destino.trim(),
            estado: v.estado,
            fecha_estimada_entrega: v.fecha_estimada_entrega.trim() || null,
            fecha_entrega: v.fecha_entrega.trim() || null
          };
          this.dialogRef.close(payload);
        }
      }
    }
  );

  ngOnInit(): void {
    if (this.isEditing && this.data.data) {
      this.objEnvio.set({
        guia_rastreo: this.data.data.guia_rastreo,
        destinatario: this.data.data.destinatario,
        telefono: this.data.data.telefono ?? '',
        direccion_destino: this.data.data.direccion_destino,
        estado: this.data.data.estado,
        fecha_estimada_entrega: this.data.data.fecha_estimada_entrega ?? '',
        fecha_entrega: this.data.data.fecha_entrega ?? ''
      });
    }
  }
}
