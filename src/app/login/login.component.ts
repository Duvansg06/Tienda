import { Component, signal } from '@angular/core';
import { NavComponent } from '../shared/components/nav/nav.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-login',
  imports: [NavComponent, HeaderComponent, FooterComponent, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
    protected readonly titulo =  signal ("Iniciar sesión");

    usuario: string = '';
    contrasena: string = '';   
    mensaje: string = '';
  
     constructor(private auth: AuthService, private router: Router) {}


    onLogin() {


    let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuarioValido = usuarios.find((u: any) =>
    u.email === this.usuario && u.contrasena === this.contrasena
  );
    if (usuarioValido) {
        this.mensaje = 'Inicio de sesión exitoso';
      // Guarda el usuario en el almacenamiento local
        localStorage.setItem('usuarioLogueado', JSON.stringify(usuarioValido));
      // Redirige al home
      this.router.navigate(['/home-uno']);

    } else {
    this.mensaje = 'Usuario o contraseña incorrectos';
   }
  }
}
