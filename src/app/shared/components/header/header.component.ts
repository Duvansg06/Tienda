import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  protected readonly foto = signal ('assets/imgLogo.jpeg');
  @Input() estaLogueado: boolean = false;
  @Output() cerrarSesion = new EventEmitter<void>();


  onCerrarSesion() {
    this.cerrarSesion.emit();
  }
}
