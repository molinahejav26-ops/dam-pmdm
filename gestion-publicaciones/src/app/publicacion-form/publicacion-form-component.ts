import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-publicacion-form',
  templateUrl: './publicacion-form-component.html',
  styleUrls: ['./publicacion-form-component.css'],
})
export class PublicacionFormComponent {
  title = new FormControl('', {
    nonNullable: true,
    validators: Validators.required,
  });
  description = new FormControl('', {
    nonNullable: true,
    validators: Validators.required,
  });
  category = new FormControl('', {
    nonNullable: true,
    validators: Validators.required,
  });
  tags = new FormControl('', { nonNullable: true });
  email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  publishNow = new FormControl(true, { nonNullable: true });
  publishDate = new FormControl('', { nonNullable: true });

  categorias = ['Tecnología', 'Diseño', 'Programación', 'Novedades'];
  mostrarVistaPrevia = false;

  constructor() {
    this.publishNow.valueChanges.subscribe((publicarAhora) => {
      if (publicarAhora) {
        this.publishDate.setValue('', { emitEvent: false });
        this.publishDate.clearValidators();
        this.publishDate.disable();
        this.publishDate.markAsUntouched();
      } else {
        this.publishDate.setValidators(Validators.required);
        this.publishDate.enable();
        this.publishDate.updateValueAndValidity();
      }
    });
    this.publishDate.disable();
  }

  /**
   * Devuelve true si el formulario completo es válido
   * (incluye la fecha cuando no se publica ahora)
   */
  get formularioValido(): boolean {
    const fechaValida = this.publishNow.value || this.publishDate.valid;
    return (
      this.title.valid &&
      this.description.valid &&
      this.category.valid &&
      this.email.valid &&
      fechaValida
    );
  }

  /**
   * Construye el objeto de publicación con los valores del formulario
   */
  obtenerPublicacion() {
    const etiquetas = this.tags.value
      ? this.tags.value
          .split(',')
          .map((t) => t.trim())
          .filter((t) => t.length > 0)
      : [];

    return {
      titulo: this.title.value,
      descripcion: this.description.value,
      categoria: this.category.value,
      etiquetas,
      email: this.email.value,
      publicarAhora: this.publishNow.value,
      fechaPublicacion: this.publishNow.value
        ? new Date().toISOString()
        : this.publishDate.value,
    };
  }

  onSubmit() {
    // Marcar todos los campos obligatorios como tocados para mostrar errores
    this.title.markAsTouched();
    this.description.markAsTouched();
    this.category.markAsTouched();
    this.email.markAsTouched();

    if (!this.publishNow.value) {
      this.publishDate.markAsTouched();
    }

    if (!this.formularioValido) {
      alert('Por favor, completa todos los campos obligatorios.');
      return;
    }

    const publicacion = this.obtenerPublicacion();
    console.log('=== Publicación enviada ===');
    console.log(publicacion);
    alert('Publicación guardada correctamente. Revisa la consola del navegador (F12).');

    this.mostrarVistaPrevia = true;
  }

  onReset() {
    this.title.reset('');
    this.description.reset('');
    this.category.reset('');
    this.tags.reset('');
    this.email.reset('');
    this.publishNow.reset(true);
    this.publishDate.reset('');
    this.publishDate.disable();
    this.mostrarVistaPrevia = false;
  }

  alternarVistaPrevia() {
    this.mostrarVistaPrevia = !this.mostrarVistaPrevia;
  }
}
