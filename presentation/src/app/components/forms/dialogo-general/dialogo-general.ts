import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

export interface DialogoGeneralData {
  icono: string;
  texto: string;
  textoAceptar?: string;
  textoCancelar?: string;
}

@Component({
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  selector: 'app-dialogo-general',
  templateUrl: './dialogo-general.html'
})
export class DialogoGeneral {
  readonly data = inject<DialogoGeneralData>(MAT_DIALOG_DATA);
}
