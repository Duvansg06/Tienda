import { Component, EventEmitter, Input, Output, signal} from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-headeruno',
  imports: [RouterModule],
  templateUrl: './headeruno.component.html',
  styleUrl: './headeruno.component.css'
})
export class HeaderunoComponent {
     protected readonly foto = signal ('assets/imgLogo.jpeg');
    @Input() estaLogueado: boolean = false;
  @Output() cerrarSesion = new EventEmitter<void>();

  constructor(private router: Router) {}

  irAlLogo(){

    if(this.estaLogueado ){
        this.router.navigate(['/home-uno']);
    }
    
  }

  onCerrarSesion() {
    this.cerrarSesion.emit();
  }
}
