import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-clinica-veterinaria-page',
  styleUrl: './clinica-veterinaria-page.css',
  templateUrl: './clinica-veterinaria-page.html',
})
export class ClinicaVeterinariaPage {
  clinicaForm = new FormGroup({
    nombre: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(30),
      Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+( [a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+)*$/)
    ]),

    apellidos: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(30),
      Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    ]),

    telefono: new FormControl('', [
      Validators.required,
      Validators.pattern( /^(\+34 ?)?[6-9]\d{8}$/)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    nombreMascota: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(30),
      Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+([ -][a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+)*$/)
    ]),

    especie: new FormControl('', Validators.required),

    sexo: new FormControl('', Validators.required),

    raza: new FormControl('', Validators.maxLength(40)),

    edad: new FormControl('', [
      Validators.required,
      Validators.min(0),
      Validators.max(30),
    ]),

    peso: new FormControl('', [
      Validators.required,
      Validators.min(0.1),
      Validators.max(90.00),
    ]),

    microchip: new FormControl('', [
      Validators.required,
      Validators.pattern(/^\d{15}$/)
    ]),

    contrasena: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(24),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S+$/)
    ]),

    motivoVisita: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(300),
    ]),

    politicaPrivacidad: new FormControl('false', [
      Validators.requiredTrue
    ]),

    recibirRecordatorios: new FormControl(''),

  })

  isInvalidField(field: string) {
    return this.clinicaForm.get(field)?.invalid && (this.clinicaForm.get(field)?.dirty || this.clinicaForm.get(field)?.touched);
  }
}
