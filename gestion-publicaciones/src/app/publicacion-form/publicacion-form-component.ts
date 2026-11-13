// src/app/publicacion-form/publicacion-form-component.ts
import { Component } from '@angular/core';
<<<<<<< HEAD
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
=======
import { ReactiveFormsModule, FormControl } from '@angular/forms';
>>>>>>> a1c1522f3b1cc849fe4f240828a994f05a6f63cf

@Component({
  selector: 'app-publicacion-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './publicacion-form-component.html', // <-- Atención a esto también
  styleUrl: './publicacion-form-component.css'
})
<<<<<<< HEAD
export class PublicacionFormComponent {
=======
export class PublicacionFormComponent { // <-- Debe llamarse exactamente así
>>>>>>> a1c1522f3b1cc849fe4f240828a994f05a6f63cf
  title = new FormControl('');
  description = new FormControl('');
  category = new FormControl('');
  tags = new FormControl('');
  email = new FormControl('');
<<<<<<< HEAD
  publishNow = new FormControl(true);
  publishDate = new FormControl('');
}
=======
  publishNow = new FormControl('now');
  publishDate = new FormControl('');

  categories: string[] = ['Tecnología', 'Diseño', 'Programación', 'Novedades'];

  sendPost() {
    console.log(this.title.value);
  }
}
>>>>>>> a1c1522f3b1cc849fe4f240828a994f05a6f63cf
