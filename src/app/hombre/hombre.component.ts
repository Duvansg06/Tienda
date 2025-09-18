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
  

    productos = signal<Producto[]>([
    {
      imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1757982501/tenis1_mkxxj9.png",
      descripcion: 'Nike Air Max Hombre',
      tallas: "Talla 10 - 11 - 12 - 13",
      precio: '$250.000'
    },
    {
      descripcion: "Nike Court Vision Low",
      tallas: "Talla 10 - 11 - 12 - 13",
      precio: "$250.000",
      imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1757982500/tenis4_uiusll.jpg"
    },
    {
      descripcion: "Air Jordan 1 Low SP Travis Scott",
      tallas: "Talla 10 - 11 - 12 - 13",
      precio: "$350.000",
      imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1757982500/tenis3_jh5dq9.jpg"
    }
  ]);



  terminoBusqueda : String = "";


    get productosFiltrados(): Producto[] {
    const termino = this.terminoBusqueda.toLowerCase();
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


