# Kanban Board

Proyecto de práctica para una prueba técnica de Angular 21. Es una aplicación standalone que permite gestionar tareas en tres columnas: To Do, In Progress y Done.

## Funcionalidades

- Crear, editar y eliminar tareas.
- Mover y reordenar tareas con Angular CDK Drag & Drop.
- Buscar por título o descripción.
- Persistir tareas en `localStorage`.
- Validar títulos y descripciones con Reactive Forms.
- Mostrar estados vacíos para cada columna.

## Decisiones técnicas

- **Standalone components:** la aplicación no usa `NgModule`.
- **Signals:** `TaskService` mantiene la única fuente de verdad del estado.
- **Reactive Forms:** el formulario de tareas concentra validación y creación/edición.
- **Angular CDK:** gestiona el movimiento y reordenamiento de tarjetas.
- **Vitest:** tests unitarios mediante el builder de Angular CLI.

El campo `position` del modelo permite conservar el orden de las tareas después de moverlas o recargar la aplicación.

## Desarrollo

Instalar dependencias:

```bash
npm install
```

Iniciar el servidor:

```bash
npm start
```

Abrir `http://localhost:4200/`.

## Verificación

```bash
npm run build
npm test -- --watch=false
```

## Próximas extensiones

NgRx, una API real, autenticación y sincronización en tiempo real quedan fuera del MVP. Se podrían añadir después sustituyendo la persistencia local sin cambiar los contratos principales de los componentes.
