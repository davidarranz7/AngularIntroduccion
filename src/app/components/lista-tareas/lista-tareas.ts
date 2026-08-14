import { Component, inject } from '@angular/core';
import { Tareas } from '../../services/tareas';



@Component({
  selector: 'app-lista-tareas',
  imports: [],
  templateUrl: './lista-tareas.html',
  styleUrl: './lista-tareas.css',
})
export class ListaTareas {
  protected readonly tareasService = inject(Tareas);
}
