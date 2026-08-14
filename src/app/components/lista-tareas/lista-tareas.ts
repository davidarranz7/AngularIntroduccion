import { Component, signal } from '@angular/core';


interface Tarea {
  id: number;
  texto: string;
  hecha: boolean
}

@Component({
  selector: 'app-lista-tareas',
  imports: [],
  templateUrl: './lista-tareas.html',
  styleUrl: './lista-tareas.css',
})
export class ListaTareas {

  protected readonly tareas = signal<Tarea[]>([
    {
      id:1,
      texto: 'Aprender Angular',
      hecha: true
    },
    {
      id:2,
      texto: 'aprender mas angular',
      hecha: true
    }
  ])

  agregarTarea(texto: string){
    this.tareas.update(arrayActual => [
      ...arrayActual,
      {
        id: arrayActual.length +1,
        texto: texto,
        hecha: false
      }
    ]);
  }

  marcarHecha(id: number) {
    this.tareas.update(arrayActual =>
      arrayActual.map(tarea =>
        tarea.id === id ? {...tarea,hecha: !tarea.hecha } : tarea
      )
    );
  }
}
