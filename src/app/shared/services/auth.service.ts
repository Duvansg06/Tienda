import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

     // Método para registrar usuario
  register(user: { nombre: string, email: string, contrasena: string }): boolean {
    // Guardar en localStorage como simulación de base de datos
    let users = JSON.parse(localStorage.getItem('usuarios') || '[]');

    // Verificar si ya existe el email
    const exists = users.some((u: any) => u.email === user.email);
    if (exists) {
      return false; // ya está registrado
    }

    // Guardar usuario nuevo
    users.push(user);
    localStorage.setItem('usuarios', JSON.stringify(users));

    return true;
  }

  

    login(usuario: string, contrasena: string): boolean {
    // simulación: podrías validar usuario y contraseña
    if (usuario === 'admin' && contrasena === '1234') {
      localStorage.setItem('usuario', usuario);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('usuario');
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('usuario') !== null;
  }




}
