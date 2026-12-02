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
import { InventarioService } from '../../shared/services/inventario.service';
import { PrintService } from '../../shared/services/print.service';
import { InventarioInput, InventarioModel } from '../../shared/models/inventario-model';
import { FrmInventario } from '../forms/frm-inventario/frm-inventario';
import { DialogoGeneral } from '../forms/dialogo-general/dialogo-general';

@Component({
  selector: 'app-inventario-component',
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
  templateUrl: './inventario-component.html'
})
export class InventarioComponent implements OnInit {
  private readonly srvInventario = inject(InventarioService);
  private readonly srvPrint = inject(PrintService);
  private readonly dialog = inject(MatDialog);

  displayedColumns: string[] = [
    'id',
    'sku',
    'codigo_barras',
    'talla',
    'color',
    'stock_actual',
    'stock_minimo',
    'botonera'
  ];
  dataSource = signal<InventarioModel[]>([]);
  panelFilterState = signal(false);

  objFilter = signal({ sku: '', codigo_barras: '', talla: '', color: '' });
  frmFilter = form(this.objFilter, (s) => {
    s.sku;
    s.codigo_barras;
    s.talla;
    s.color;
  });

  protected readonly inventarioResource = this.srvInventario.inventario;

  constructor() {
    effect(() => {
      const res = this.srvInventario.inventario.value();
      if (res !== undefined) {
        this.dataSource.set(Array.isArray(res) ? res : (res.data ?? []));
      }
    });
  }

  ngOnInit(): void {
    this.resetearFiltro();
  }

  private resetearFiltro(): void {
    this.objFilter.set({ sku: '', codigo_barras: '', talla: '', color: '' });
    this.srvInventario.filtrar({});
  }

  private alertar(icono: string, texto: string): void {
    this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: { icono, texto, textoAceptar: 'Aceptar' }
    });
  }

  private mostrarDialogo(
    titulo: string,
    datos?: InventarioModel,
    info = false,
    id?: number
  ): void {
    const ref = this.dialog.open<FrmInventario, unknown, InventarioInput | false | undefined>(
      FrmInventario,
      {
        width: '90vw',
        maxWidth: '38rem',
        data: { title: titulo, data: datos, info },
        disableClose: true
      }
    );

    ref.afterClosed().subscribe((resultado) => {
      if (!resultado) return;
      this.srvInventario.guardar(resultado, id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', id === undefined ? 'Variante creada' : 'Variante actualizada');
        },
        error: () => this.alertar('error', 'No se pudo guardar la variante')
      });
    });
  }

  onCreate(): void {
    this.mostrarDialogo('Nueva Variante de Inventario');
  }

  onEdit(id: number): void {
    this.srvInventario.obtenerPorId(id).subscribe({
      next: (res) => {
        const item = 'data' in res ? res.data : res;
        if (item) this.mostrarDialogo('Editar Variante', item, false, id);
      },
      error: () => this.alertar('error', 'No se pudo cargar la variante')
    });
  }

  onInfo(id: number): void {
    const local = this.dataSource().find((v) => v.id === id);
    if (local) this.mostrarDialogo('Información de Inventario', local, true);
  }

  onDelete(id: number): void {
    const ref = this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: {
        icono: 'warning',
        texto: '¿Está seguro de eliminar esta variante?',
        textoAceptar: 'Eliminar',
        textoCancelar: 'Cancelar'
      }
    });

    ref.afterClosed().subscribe((ok) => {
      if (!ok) return;
      this.srvInventario.eliminar(id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', 'Variante eliminada');
        },
        error: () => this.alertar('error', 'No se pudo eliminar la variante')
      });
    });
  }

  onBuscarBarcode(): void {
    const codigo = this.objFilter().codigo_barras.trim();
    if (!codigo) return;
    this.srvInventario.buscarPorCodigoBarras(codigo).subscribe({
      next: (res) => {
        const item = 'data' in res ? res.data : res;
        if (item) {
          this.dataSource.set([item]);
        } else {
          this.alertar('info', 'No se encontró ninguna variante con ese código de barras');
        }
      },
      error: () => this.alertar('error', 'Código de barras no encontrado')
    });
  }

  onFilterChange(): void {
    const f = this.objFilter();
    this.srvInventario.filtrar({
      sku: f.sku,
      codigo_barras: f.codigo_barras,
      talla: f.talla,
      color: f.color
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
    const cols = ['ID', 'SKU', 'Código Barras', 'Talla', 'Color', 'Stock', 'Mínimo'];
    const rows = this.dataSource().map((v) => [
      String(v.id),
      v.sku,
      v.codigo_barras,
      v.talla,
      v.color,
      String(v.stock_actual),
      String(v.stock_minimo)
    ]);
    this.srvPrint.print(cols, rows, 'Inventario de Variantes');
  }
}
