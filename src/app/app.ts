import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaTareas } from './components/lista-tareas/lista-tareas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaTareas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('miPrimerProyecto');
  protected readonly bloqueado = signal(true);

  saludar() {
    this.bloqueado.update(valorActual => !valorActual)
    console.log('!boton pulsado¡');
  }
}

