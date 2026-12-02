import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-error403-component',
  imports: [RouterLink, MatCardModule, MatButtonModule],
  template: `
    <mat-card appearance="outlined" class="p-8 text-center max-w-md mx-auto mt-12 bg-white!">
      <h2 class="text-2xl font-semibold text-slate-800 mb-3">Acceso denegado</h2>
      <p class="mb-6 text-slate-600">No tiene permisos para acceder a este módulo.</p>
      <a mat-flat-button routerLink="/home">Volver al inicio</a>
    </mat-card>
  `
})
export class Error403Component {}
