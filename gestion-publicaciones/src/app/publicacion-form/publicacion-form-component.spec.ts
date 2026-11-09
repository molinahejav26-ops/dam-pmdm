import { describe, expect, it } from 'vitest';
import { PublicacionFormComponent } from './publicacion-form-component';

describe('PublicacionFormComponent', () => {
  it('starts with the publication date disabled', () => {
    const component = new PublicacionFormComponent();

    expect(component.publishNow.value).toBe(true);
    expect(component.publishDate.disabled).toBe(true);
  });

  it('requires a date when scheduling a publication', () => {
    const component = new PublicacionFormComponent();
    component.title.setValue('Título');
    component.description.setValue('Descripción');
    component.category.setValue('Tecnología');
    component.email.setValue('autor@ejemplo.com');
    component.publishNow.setValue(false);

    expect(component.publishDate.enabled).toBe(true);
    expect(component.publishDate.hasError('required')).toBe(true);
    expect(component.formularioValido).toBe(false);

    component.publishDate.setValue('2026-11-10');
    expect(component.formularioValido).toBe(true);
  });

  it('clears and disables the date when publishing immediately', () => {
    const component = new PublicacionFormComponent();
    component.publishNow.setValue(false);
    component.publishDate.setValue('2026-11-10');
    component.publishNow.setValue(true);

    expect(component.publishDate.disabled).toBe(true);
    expect(component.publishDate.value).toBe('');
  });
});
