// src/app/publicacion-form/publicacion-form-component.ts
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-publicacion-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './publicacion-form-component.html', // <-- Atención a esto también
  styleUrl: './publicacion-form-component.css'
})
export class PublicacionFormComponent { // <-- Debe llamarse exactamente así
  title = new FormControl('');
  description = new FormControl('');
  category = new FormControl('');
  tags = new FormControl('');
  email = new FormControl('');
  publishNow = new FormControl('now');
  publishDate = new FormControl('');

  categories: string[] = ['Tecnología', 'Diseño', 'Programación', 'Novedades'];

  sendPost() {
    console.log(this.title.value);
  }
}