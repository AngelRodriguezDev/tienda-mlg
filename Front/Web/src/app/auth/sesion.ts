export interface Cliente {
  id: number;
  nombre: string;
  apellidos: string;
  direccion: string;
  email: string;
}

export interface Sesion {
  token: string;
  cliente: Cliente;
}

export interface Registro extends Omit<Cliente, 'id'> {
  password: string;
}

