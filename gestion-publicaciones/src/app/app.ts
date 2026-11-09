import { Component } from '@angular/core';
import { PublicacionFormComponent } from './publicacion-form/publicacion-form-component';

@Component({
  imports: [PublicacionFormComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = 'gestion-publicaciones';
}
