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
import { PrendaService } from '../../shared/services/prenda.service';
import { PrintService } from '../../shared/services/print.service';
import { PrendaInput, PrendaModel } from '../../shared/models/prenda-model';
import { FrmPrenda } from '../forms/frm-prenda/frm-prenda';
import { DialogoGeneral } from '../forms/dialogo-general/dialogo-general';

@Component({
  selector: 'app-prendas-component',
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
  templateUrl: './prendas-component.html'
})
export class PrendasComponent implements OnInit {
  private readonly srvPrenda = inject(PrendaService);
  private readonly srvPrint = inject(PrintService);
  private readonly dialog = inject(MatDialog);

  displayedColumns: string[] = [
    'id',
    'codigo_estilo',
    'nombre',
    'genero',
    'precio_costo',
    'precio_venta',
    'botonera'
  ];
  dataSource = signal<PrendaModel[]>([]);
  panelFilterState = signal(false);

  objFilter = signal({ nombre: '', codigo_estilo: '', genero: '' });
  frmFilter = form(this.objFilter, (s) => {
    s.nombre;
    s.codigo_estilo;
    s.genero;
  });

  protected readonly prendasResource = this.srvPrenda.prendas;

  constructor() {
    effect(() => {
      const res = this.srvPrenda.prendas.value();
      if (res !== undefined) {
        this.dataSource.set(Array.isArray(res) ? res : (res.data ?? []));
      }
    });
  }

  ngOnInit(): void {
    this.resetearFiltro();
  }

  private resetearFiltro(): void {
    this.objFilter.set({ nombre: '', codigo_estilo: '', genero: '' });
    this.srvPrenda.filtrar({});
  }

  private alertar(icono: string, texto: string): void {
    this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: { icono, texto, textoAceptar: 'Aceptar' }
    });
  }

  private mostrarDialogo(titulo: string, datos?: PrendaModel, info = false, id?: number): void {
    const ref = this.dialog.open<FrmPrenda, unknown, PrendaInput | false | undefined>(FrmPrenda, {
      width: '90vw',
      maxWidth: '38rem',
      data: { title: titulo, data: datos, info },
      disableClose: true
    });

    ref.afterClosed().subscribe((resultado) => {
      if (!resultado) return;
      this.srvPrenda.guardar(resultado, id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', id === undefined ? 'Prenda creada' : 'Prenda actualizada');
        },
        error: () => this.alertar('error', 'No se pudo guardar la prenda')
      });
    });
  }

  onCreate(): void {
    this.mostrarDialogo('Nueva Prenda');
  }

  onEdit(id: number): void {
    this.srvPrenda.obtenerPorId(id).subscribe({
      next: (res) => {
        const item = 'data' in res ? res.data : res;
        if (item) this.mostrarDialogo('Editar Prenda', item, false, id);
      },
      error: () => this.alertar('error', 'No se pudo cargar la prenda')
    });
  }

  onInfo(id: number): void {
    const local = this.dataSource().find((p) => p.id === id);
    if (local) this.mostrarDialogo('Información de la Prenda', local, true);
  }

  onDelete(id: number): void {
    const ref = this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: {
        icono: 'warning',
        texto: '¿Está seguro de eliminar esta prenda?',
        textoAceptar: 'Eliminar',
        textoCancelar: 'Cancelar'
      }
    });

    ref.afterClosed().subscribe((ok) => {
      if (!ok) return;
      this.srvPrenda.eliminar(id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', 'Prenda eliminada');
        },
        error: () => this.alertar('error', 'No se pudo eliminar la prenda')
      });
    });
  }

  onFilterChange(): void {
    const f = this.objFilter();
    this.srvPrenda.filtrar({
      nombre: f.nombre,
      codigo_estilo: f.codigo_estilo,
      genero: f.genero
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
    const cols = ['ID', 'Estilo', 'Nombre', 'Género', 'Costo', 'Venta'];
    const rows = this.dataSource().map((p) => [
      String(p.id),
      p.codigo_estilo,
      p.nombre,
      p.genero,
      String(p.precio_costo),
      String(p.precio_venta)
    ]);
    this.srvPrint.print(cols, rows, 'Catálogo de Prendas');
  }
}
