import { Component, signal} from '@angular/core';
import { NavComponent } from '../shared/components/nav/nav.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';
import { AuthService } from '../shared/services/auth.service';
import { Router } from '@angular/router';
import { HeaderunoComponent } from '../shared/components/headeruno/headeruno.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Producto {
  descripcion: string;
  tallas: string;
  precio: string;
  imagen: string;
}


@Component({
  selector: 'app-mujer',
  imports: [NavComponent, HeaderComponent, FooterComponent, HeaderunoComponent, FormsModule, CommonModule],
  templateUrl: './mujer.component.html',
  styleUrl: './mujer.component.css'
})
export class MujerComponent {

 productos = signal<Producto[]>([
  {
    imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1757982500/tenis5_duj216.jpg" ,
    descripcion: "Nike Air Force 1 Shadow",
    tallas: "Talla: 5 - 6 - 7 - 8",
    precio: '$320.000'
  },
  {
    imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1757982499/tenis6_dqqjfn.jpg",
    descripcion: "Nike Air Max Verona",
    tallas: "Talla: 5 - 6 - 7 - 8", 
    precio: "$300.000"
  },
  {
    imagen: "https://res.cloudinary.com/dshqbl8d1/image/upload/v1758194671/tenis7_pssc0c.jpg",
    descripcion: "Nike Air Max Dia SE",
    tallas: "Talla: 5 - 6 - 7 - 8",
    precio: "$350.000"
  },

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
