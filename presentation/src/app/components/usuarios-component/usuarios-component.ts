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
import { UsuarioService } from '../../shared/services/usuario.service';
import { PrintService } from '../../shared/services/print.service';
import { UsuarioInput, UsuarioModel } from '../../shared/models/usuario-model';
import { FrmUsuario } from '../forms/frm-usuario/frm-usuario';
import { DialogoGeneral } from '../forms/dialogo-general/dialogo-general';

@Component({
  selector: 'app-usuarios-component',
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
  templateUrl: './usuarios-component.html'
})
export class UsuariosComponent implements OnInit {
  private readonly srvUsuario = inject(UsuarioService);
  private readonly srvPrint = inject(PrintService);
  private readonly dialog = inject(MatDialog);

  displayedColumns: string[] = ['id', 'nombre', 'email', 'rol_id', 'activo', 'botonera'];
  dataSource = signal<UsuarioModel[]>([]);
  panelFilterState = signal(false);

  objFilter = signal({ nombre: '', email: '' });
  frmFilter = form(this.objFilter, (s) => {
    s.nombre;
    s.email;
  });

  protected readonly usuariosResource = this.srvUsuario.usuarios;

  constructor() {
    effect(() => {
      const res = this.srvUsuario.usuarios.value();
      if (res !== undefined) {
        this.dataSource.set(Array.isArray(res) ? res : (res.data ?? []));
      }
    });
  }

  ngOnInit(): void {
    this.resetearFiltro();
  }

  private resetearFiltro(): void {
    this.objFilter.set({ nombre: '', email: '' });
    this.srvUsuario.filtrar({});
  }

  private alertar(icono: string, texto: string): void {
    this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: { icono, texto, textoAceptar: 'Aceptar' }
    });
  }

  private mostrarDialogo(titulo: string, datos?: UsuarioModel, info = false, id?: number): void {
    const ref = this.dialog.open<FrmUsuario, unknown, UsuarioInput | false | undefined>(FrmUsuario, {
      width: '90vw',
      maxWidth: '34rem',
      data: { title: titulo, data: datos, info },
      disableClose: true
    });

    ref.afterClosed().subscribe((resultado) => {
      if (!resultado) return;
      this.srvUsuario.guardar(resultado, id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', id === undefined ? 'Usuario creado' : 'Usuario actualizado');
        },
        error: () => this.alertar('error', 'No se pudo guardar el usuario')
      });
    });
  }

  onCreate(): void {
    this.mostrarDialogo('Nuevo Usuario');
  }

  onEdit(id: number): void {
    this.srvUsuario.obtenerPorId(id).subscribe({
      next: (res) => {
        const item = 'data' in res ? res.data : res;
        if (item) this.mostrarDialogo('Editar Usuario', item, false, id);
      },
      error: () => this.alertar('error', 'No se pudo cargar el usuario')
    });
  }

  onInfo(id: number): void {
    const local = this.dataSource().find((u) => u.id === id);
    if (local) {
      this.mostrarDialogo('Información del Usuario', local, true);
    }
  }

  onDelete(id: number): void {
    const ref = this.dialog.open(DialogoGeneral, {
      width: '30vw',
      maxWidth: '20rem',
      data: {
        icono: 'warning',
        texto: '¿Está seguro de eliminar este usuario?',
        textoAceptar: 'Eliminar',
        textoCancelar: 'Cancelar'
      }
    });

    ref.afterClosed().subscribe((ok) => {
      if (!ok) return;
      this.srvUsuario.eliminar(id).subscribe({
        next: () => {
          this.resetearFiltro();
          this.alertar('check', 'Usuario eliminado');
        },
        error: () => this.alertar('error', 'No se pudo eliminar el usuario')
      });
    });
  }

  onFilterChange(): void {
    const f = this.objFilter();
    this.srvUsuario.filtrar({ nombre: f.nombre, email: f.email });
  }

  onFilterClose(): void {
    this.resetearFiltro();
    this.panelFilterState.set(false);
  }

  toggleFilterPanel(): void {
    this.panelFilterState.update((v) => !v);
  }

  rolNombre(rolId: number): string {
    if (rolId === 1) return 'Administrador';
    if (rolId === 2) return 'Gestor de Inventario';
    if (rolId === 3) return 'Despachador';
    return String(rolId);
  }

  onPrint(): void {
    const cols = ['ID', 'Nombre', 'Correo', 'Rol', 'Estado'];
    const rows = this.dataSource().map((u) => [
      String(u.id),
      `${u.nombre} ${u.apellidos}`,
      u.email,
      u.rol_nombre ?? this.rolNombre(u.rol_id),
      u.activo ? 'Activo' : 'Inactivo'
    ]);
    this.srvPrint.print(cols, rows, 'Catálogo de Usuarios');
  }
}
