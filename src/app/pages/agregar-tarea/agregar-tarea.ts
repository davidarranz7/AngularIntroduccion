import { Component, inject } from '@angular/core';
import { Tareas } from '../../services/tareas';

@Component({
  selector: 'app-agregar-tarea',
  imports: [],
  templateUrl: './agregar-tarea.html',
  styleUrl: './agregar-tarea.css',
})
export class AgregarTarea {
  protected readonly tareasService = inject(Tareas);
}
