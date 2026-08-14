import { Component } from '@angular/core';
import { signal } from '@angular/core';
import { ListaTareas } from './../../components/lista-tareas/lista-tareas';

@Component({
  selector: 'app-home',
  imports: [ListaTareas],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
    protected readonly title = signal('miPrimerProyecto');
  protected readonly bloqueado = signal(true);

  saludar() {
    this.bloqueado.update(valorActual => !valorActual)
    console.log('!boton pulsado¡');
  }
}
