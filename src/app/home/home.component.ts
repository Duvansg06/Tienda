
import { Component, signal } from '@angular/core';
import { NavComponent } from '../shared/components/nav/nav.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-home',
  imports: [NavComponent, FooterComponent, HeaderComponent, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'

})
export class HomeComponent {
     user = { name: '' };
    protected readonly titulo2 = signal ("¿Quiénes somos?");
    protected readonly video = signal ("assets/videos/viewNike.mp4");
    protected readonly descripcion = signal ("En Outlet DG vivimos y respiramos tenis.  Somos un espacio creado para los que buscan estilo, calidad y autenticidad Nike a precios irresistibles.Aquí no solo vendemos calzado: impulsamos tu energía, tu actitud y tu forma de destacar en cada paso.Bienvenido al outlet donde tu próxima historia comienza con un par de tenis.")

    constructor(private router: Router) {
      const usuarioLogueado = JSON.parse(localStorage.getItem('usuarioLogueado') || '{}');
      this.user.name = usuarioLogueado.nombre || '';
  }


    get estaLogueado(): boolean {
  return !!localStorage.getItem('usuarioLogueado');
  }


  cerrarSesion() {
    localStorage.removeItem('usuarioLogueado');
    this.router.navigate(['/login']);
  }

 
}

