# Gestión de publicaciones de Blog - Angular

Proyecto Angular 22 con componentes standalone que implementa un formulario reactivo para la gestión de publicaciones de un blog.

## Estructura

```
gestion-publicaciones/
├── .angular/
├── .editorconfig
├── .gitignore
├── .prettierrc
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.spec.json
├── public/
│   └── favicon.ico
└── src/
    ├── index.html
    ├── styles.css
    ├── main.ts
    └── app/
        ├── app.ts
        ├── app.html
        ├── app.css
        ├── app.config.ts
        ├── app.routes.ts
        └── publicacion-form/
            ├── publicacion-form-component.ts
            ├── publicacion-form-component.html
            └── publicacion-form-component.css
```

## Requisitos

- Node.js (>= 18)
- Angular CLI (instalado con `npm install`)

## Instalación

```bash
cd gestion-publicaciones
npm install
```

## Ejecución

```bash
ng serve
```

La aplicación estará disponible en `http://localhost:4200`.

## Características del formulario

Formulario reactivo construido con instancias independientes de `FormControl` (una por campo):

| Campo | Control | Tipo de entrada | Validación |
|-------|---------|-----------------|------------|
| Título | `title` | `<input type="text">` | Requerido |
| Descripción | `description` | `<textarea>` | Requerido |
| Categoría | `category` | `<select>` | Requerido (Tecnología, Diseño, Programación, Novedades) |
| Etiquetas | `tags` | `<input type="text">` | Opcional (separadas por comas) |
| Email del autor | `email` | `<input type="email">` | Requerido + formato email |
| Publicar ahora | `publishNow` | Checkbox | Opcional |
| Fecha de publicación | `publishDate` | `<input type="date">` | Requerido si no se publica ahora |

### Comportamiento
- Al marcar **"Publicar ahora"**, el campo de fecha se desactiva.
- Al desmarcar **"Publicar ahora"**, el campo de fecha se activa y se vuelve obligatorio.
- Al enviar, los datos se muestran en la consola del navegador y se confirma con una alerta.

## Scripts disponibles

| Script | Descripción |
|--------|-------------|
| `ng serve` | Inicia el servidor de desarrollo |
| `ng build` | Compila el proyecto para producción |
| `ng test` | Ejecuta los tests |
