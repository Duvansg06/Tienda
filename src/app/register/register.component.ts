import { Component, signal } from '@angular/core';
import { NavComponent } from '../shared/components/nav/nav.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';
import { User } from '../model/app.model';
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-register',
  standalone: true,
  imports: [NavComponent, HeaderComponent, FooterComponent, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  nombre: string = '';
  email: string = '';
  contrasena: string = '';   
  mensaje: string = '';
 

  constructor (private auth: AuthService, private router: Router) {}  

  registrar() {

    const usuario = {
    nombre: this.nombre,
    email: this.email,
    contrasena: this.contrasena
  };

   let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
  usuarios.push(usuario);
  localStorage.setItem('usuarios', JSON.stringify(usuarios));

     this.mensaje = `Usuario ${this.nombre} registrado con éxito`;
      
 }
}
