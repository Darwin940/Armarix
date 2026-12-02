import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { form, FormField } from '@angular/forms/signals';
import { EnvioService } from '../../shared/services/envio.service';
import { PrintService } from '../../shared/services/print.service';
import { EnvioInput, EnvioModel } from '../../shared/models/envio-model';
import { FrmEnvio } from '../forms/frm-envio/frm-envio';
import { DialogoGeneral } from '../forms/dialogo-general/dialogo-general';

@Component({
  selector: 'app-envios-component',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatDialogModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatInputModule,
    FormField
  ],
  templateUrl: './envios-component.html'
})
export class EnviosComponent implements OnInit {
  private readonly srvEnvio = inject(EnvioService);
  private readonly srvPrint = inject(PrintService);
  private readonly dialog = inject(MatDialog);

  displayedColumns: string[] = [
    'id',
    'guia_rastreo',
    'destinatario',
    'estado',
    'fecha_estimada_entrega',
    'botonera'
  ];
  dataSource = signal<EnvioModel[]>([]);
  panelFilterState = signal(false);

  objFilter = signal({ guia_rastreo: '', destinatario: '', estado: '' });
  frmFilter = form(this.objFilter, (s) => {
    s.guia_rastreo;
    s.destinatario;
    s.estado;
  });

  protected readonly enviosResource = this.srvEnvio.envios;

  constructor() {
    effect(() => {
      const res = this.srvEnvio.envios.value();
      if (res !== undefined) {
        this.dataSource.set(Array.isArray(res) ? res : (res.data ?? []));
      }
    });
  }

  ngOnInit(): void {
    this.resetearFiltro();
  }

  private resetearFiltro(): void {
    this.objFilter.set({ guia_rastreo: '', destinatario: '', estado: '' });
    this.srvEnvio.filtrar({});
  }

  private alertar(icono: string, texto: string): void {
    this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: { icono, texto, textoAceptar: 'Aceptar' }
    });
  }

  private mostrarDialogo(titulo: string, datos?: EnvioModel, info = false, id?: number): void {
    const ref = this.dialog.open<FrmEnvio, unknown, EnvioInput | false | undefined>(FrmEnvio, {
      width: '90vw',
      maxWidth: '38rem',
      data: { title: titulo, data: datos, info },
      disableClose: true
    });

    ref.afterClosed().subscribe((resultado) => {
      if (!resultado) return;
      this.srvEnvio.guardar(resultado, id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', id === undefined ? 'Envío creado' : 'Envío actualizado');
        },
        error: () => this.alertar('error', 'No se pudo guardar el envío')
      });
    });
  }

  onCreate(): void {
    this.mostrarDialogo('Nuevo Envío');
  }

  onEdit(id: number): void {
    this.srvEnvio.obtenerPorId(id).subscribe({
      next: (res) => {
        const item = 'data' in res ? res.data : res;
        if (item) this.mostrarDialogo('Editar Envío', item, false, id);
      },
      error: () => this.alertar('error', 'No se pudo cargar el envío')
    });
  }

  onInfo(id: number): void {
    const local = this.dataSource().find((e) => e.id === id);
    if (local) this.mostrarDialogo('Información del Envío', local, true);
  }

  onDelete(id: number): void {
    const ref = this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: {
        icono: 'warning',
        texto: '¿Está seguro de eliminar este envío?',
        textoAceptar: 'Eliminar',
        textoCancelar: 'Cancelar'
      }
    });

    ref.afterClosed().subscribe((ok) => {
      if (!ok) return;
      this.srvEnvio.eliminar(id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', 'Envío eliminado');
        },
        error: () => this.alertar('error', 'No se pudo eliminar el envío')
      });
    });
  }

  onRastrearGuia(): void {
    const guia = this.objFilter().guia_rastreo.trim();
    if (!guia) return;
    this.srvEnvio.rastrearPorGuia(guia).subscribe({
      next: (res) => {
        const item = 'data' in res ? res.data : res;
        if (item) {
          this.dataSource.set([item]);
        } else {
          this.alertar('info', 'No se encontró ningún envío con esa guía');
        }
      },
      error: () => this.alertar('error', 'Guía de rastreo no encontrada')
    });
  }

  onFilterChange(): void {
    const f = this.objFilter();
    this.srvEnvio.filtrar({
      guia_rastreo: f.guia_rastreo,
      destinatario: f.destinatario,
      estado: f.estado
    });
  }

  onFilterClose(): void {
    this.resetearFiltro();
    this.panelFilterState.set(false);
  }

  toggleFilterPanel(): void {
    this.panelFilterState.update((v) => !v);
  }

  onPrint(): void {
    const cols = ['ID', 'Guía', 'Destinatario', 'Estado', 'Entrega Estimada'];
    const rows = this.dataSource().map((e) => [
      String(e.id),
      e.guia_rastreo,
      e.destinatario,
      e.estado,
      e.fecha_estimada_entrega ?? ''
    ]);
    this.srvPrint.print(cols, rows, 'Gestión de Envíos');
  }
}
