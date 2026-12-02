export class User {
  id: string;
  email: string;
  rol_id: number;

  get nombre(): string {
    return this.email;
  }

  get rol(): number {
    return this.rol_id;
  }

  constructor(usr?: Partial<User> & { rol?: number }) {
    this.id = usr?.id !== undefined ? String(usr.id) : '';
    this.email = usr?.email ?? '';
    this.rol_id = usr?.rol_id ?? usr?.rol ?? -1;
  }
}
