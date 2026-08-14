import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AgregarTarea } from './pages/agregar-tarea/agregar-tarea';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'agregarTarea', component: AgregarTarea }
];
