import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

interface Tarea {
  id: number;
  texto: string;
  hecha: boolean
}

@Injectable({
  providedIn: 'root',
})


export class Tareas {

   readonly tareas = signal<Tarea[]>([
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
        id: Date.now(),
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
