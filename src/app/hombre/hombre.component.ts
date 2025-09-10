import { Component, signal} from '@angular/core';
import { NavComponent } from '../shared/components/nav/nav.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { HeaderunoComponent } from '../shared/components/headeruno/headeruno.component';
import { Router } from '@angular/router'; 
import { AuthService } from '../shared/services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


interface Producto {
  descripcion: string;
  tallas: string;
  precio: string;
  imagen: string;
}


@Component({
  selector: 'app-hombre',
  standalone: true,
  imports: [NavComponent, HeaderComponent, FooterComponent, HeaderunoComponent, FormsModule, CommonModule],
  templateUrl: './hombre.component.html',
  styleUrl: './hombre.component.css'
})
export class HombreComponent {
    protected readonly titulo = signal ("Bienvenido a la sección de hombres");
    // protected readonly descripcionTenis1 = signal ("Air Jordan 1 Retro High OG");
    // protected readonly tallasTenis1 = signal("Talla 10 - 11 - 12 - 13");
    // protected readonly precioTenis1 = signal("$300.000");
    // protected readonly imagenTenis1 = signal("assets/tenis1.png");


    productos = signal<Producto[]>([
    {
      imagen: "assets/tenis1.png",
      descripcion: 'Nike Air Max Hombre',
      tallas: "Talla 10 - 11 - 12 - 13",
      precio: '$250.000'
    },
    {
      descripcion: "Nike Court Vision Low",
      tallas: "Talla 10 - 11 - 12 - 13",
      precio: "$250.000",
      imagen: "assets/tenis4.jpeg"
    },
    {
      descripcion: "Air Jordan 1 Low SP Travis Scott",
      tallas: "Talla 10 - 11 - 12 - 13",
      precio: "$350.000",
      imagen: "assets/tenis3.jpeg"
    }
  ]);



  terminoBusqueda = signal("");


    get productosFiltrados(): Producto[] {
    const termino = this.terminoBusqueda().toLowerCase();
    return this.productos().filter(p =>
      p.descripcion.toLowerCase().includes(termino)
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


