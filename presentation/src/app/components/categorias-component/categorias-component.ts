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
import { CategoriaService } from '../../shared/services/categoria.service';
import { PrintService } from '../../shared/services/print.service';
import { CategoriaInput, CategoriaModel } from '../../shared/models/categoria-model';
import { FrmCategoria } from '../forms/frm-categoria/frm-categoria';
import { DialogoGeneral } from '../forms/dialogo-general/dialogo-general';

@Component({
  selector: 'app-categorias-component',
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
  templateUrl: './categorias-component.html'
})
export class CategoriasComponent implements OnInit {
  private readonly srvCategoria = inject(CategoriaService);
  private readonly srvPrint = inject(PrintService);
  private readonly dialog = inject(MatDialog);

  displayedColumns: string[] = ['id', 'nombre', 'descripcion', 'botonera'];
  dataSource = signal<CategoriaModel[]>([]);
  panelFilterState = signal(false);

  objFilter = signal({ nombre: '' });
  frmFilter = form(this.objFilter, (s) => {
    s.nombre;
  });

  protected readonly categoriasResource = this.srvCategoria.categorias;

  constructor() {
    effect(() => {
      const res = this.srvCategoria.categorias.value();
      if (res !== undefined) {
        this.dataSource.set(Array.isArray(res) ? res : (res.data ?? []));
      }
    });
  }

  ngOnInit(): void {
    this.resetearFiltro();
  }

  private resetearFiltro(): void {
    this.objFilter.set({ nombre: '' });
    this.srvCategoria.filtrar({});
  }

  private alertar(icono: string, texto: string): void {
    this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: { icono, texto, textoAceptar: 'Aceptar' }
    });
  }

  private mostrarDialogo(titulo: string, datos?: CategoriaModel, info = false, id?: number): void {
    const ref = this.dialog.open<FrmCategoria, unknown, CategoriaInput | false | undefined>(
      FrmCategoria,
      {
        width: '90vw',
        maxWidth: '32rem',
        data: { title: titulo, data: datos, info },
        disableClose: true
      }
    );

    ref.afterClosed().subscribe((resultado) => {
      if (!resultado) return;
      this.srvCategoria.guardar(resultado, id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', id === undefined ? 'Categoría creada' : 'Categoría actualizada');
        },
        error: () => this.alertar('error', 'No se pudo guardar la categoría')
      });
    });
  }

  onCreate(): void {
    this.mostrarDialogo('Nueva Categoría');
  }

  onEdit(id: number): void {
    this.srvCategoria.obtenerPorId(id).subscribe({
      next: (res) => {
        const item = 'data' in res ? res.data : res;
        if (item) this.mostrarDialogo('Editar Categoría', item, false, id);
      },
      error: () => this.alertar('error', 'No se pudo cargar la categoría')
    });
  }

  onInfo(id: number): void {
    const local = this.dataSource().find((c) => c.id === id);
    if (local) this.mostrarDialogo('Información de la Categoría', local, true);
  }

  onDelete(id: number): void {
    const ref = this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: {
        icono: 'warning',
        texto: '¿Está seguro de eliminar esta categoría?',
        textoAceptar: 'Eliminar',
        textoCancelar: 'Cancelar'
      }
    });

    ref.afterClosed().subscribe((ok) => {
      if (!ok) return;
      this.srvCategoria.eliminar(id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', 'Categoría eliminada');
        },
        error: () => this.alertar('error', 'No se pudo eliminar la categoría')
      });
    });
  }

  onFilterChange(): void {
    this.srvCategoria.filtrar({ nombre: this.objFilter().nombre });
  }

  onFilterClose(): void {
    this.resetearFiltro();
    this.panelFilterState.set(false);
  }

  toggleFilterPanel(): void {
    this.panelFilterState.update((v) => !v);
  }

  onPrint(): void {
    const cols = ['ID', 'Nombre', 'Descripción'];
    const rows = this.dataSource().map((c) => [String(c.id), c.nombre, c.descripcion ?? '']);
    this.srvPrint.print(cols, rows, 'Catálogo de Categorías');
  }
}
