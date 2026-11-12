import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-publicacion-form',
  templateUrl: './publicacion-form-component.html',
  styleUrls: ['./publicacion-form-component.css'],
})
export class PublicacionFormComponent {
  title = new FormControl('');
  description = new FormControl('');
  category = new FormControl('');
  tags = new FormControl('');
  email = new FormControl('');
  publishNow = new FormControl(true);
  publishDate = new FormControl('');
}
