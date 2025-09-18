import { Component, signal } from '@angular/core';
import { NavComponent } from '../shared/components/nav/nav.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { HeaderunoComponent } from '../shared/components/headeruno/headeruno.component';
import { AuthService } from '../shared/services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Producto {
  descripcion: string;
  tallas: string;
  precio: string;
  imagen: string;
}

@Component({
  selector: 'app-novedades',
  imports: [NavComponent, HeaderComponent, FooterComponent, HeaderunoComponent, FormsModule, CommonModule],
  templateUrl: './novedades.component.html',
  styleUrl: './novedades.component.css'
})
export class NovedadesComponent {


  productos = signal<Producto[]>([
    {
      imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1758194671/tenis8_v6yzrc.jpg",
      descripcion: 'Nike Vomero 18',
      tallas: "Talla: 7 - 8 - 9 - 10 - 11",
      precio: "$400.000"
    },
    {
      imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1757982499/tenis10_gsk6qg.jpg",
      descripcion: 'Nike Dunk Low x LEGO®',
      tallas: "Talla: 7 - 8 - 9 - 10 - 11 ",
      precio: "$450.000"
    },
    {
      imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1757982500/tenis9_zahdya.jpg",
      descripcion: 'Nike Ava Rover',
      tallas: "Talla: 7 - 8 - 9 - 10 - 11",
      precio: "$500.000"
    }
  ]);


  terminoBusqueda = signal("");

   get productosFiltrados(): Producto[] {
     const termino = this.terminoBusqueda();
     return this.productos().filter(producto =>
       producto.descripcion.toLowerCase().includes(termino.toLowerCase())
     );
   }

   constructor(private auth: AuthService, private router: Router) {}

    get estaLogueado(): boolean {
    return this.auth.isLoggedIn();
  }

  
  cerrarSesion() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
