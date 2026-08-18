⚡ Orden rápido de desarrollo
BoardComponent standalone
Crea el componente raíz del tablero.
Renderiza tres columnas: To Do, In Progress, Done.

ColumnComponent
Recibe una lista de tareas filtradas por estado.
Usa *ngFor para mostrar TaskCardComponent.

TaskCardComponent
Muestra título y descripción de la tarea.
Configura @Input() para recibir datos.
Modelo y servicio
Define Task { id, title, description, status }.

Crea TaskService con un BehaviorSubject<Task[]> para simular API.
Drag & Drop con CDK
Importa DragDropModule.
Permite mover tareas entre columnas.
Al soltar, actualiza estado con Signals o NgRx.

State management
Opción rápida: Signals → signal<Task[]>([]).
Opción más completa: NgRx con actions/reducer/effects.
RxJS operators
debounceTime en buscador de tareas.
switchMap para simular llamadas a API al mover tareas.
catchError para mostrar notificaciones si falla algo.

🎯 Resultado en pocas horas
Tablero con columnas y tareas.
Drag & drop funcionando.
Estado reactivo con Signals o NgRx.
Búsqueda con RxJS operators.
estructura recomendada

src/
 └── app/
      ├── board/
      │    ├── board.component.ts        → Componente raíz del tablero
      │    ├── board.component.html      → Renderiza columnas
      │    └── board.component.scss      → Estilos del tablero
      │
      ├── column/
      │    ├── column.component.ts       → Componente de columna (To Do, In Progress, Done)
      │    ├── column.component.html
      │    └── column.component.scss
      │
      ├── task-card/
      │    ├── task-card.component.ts    → Componente tarjeta de tarea
      │    ├── task-card.component.html
      │    └── task-card.component.scss
      │
      ├── models/
      │    └── task.model.ts             → Interfaz Task { id, title, description, status }
      │
      ├── services/
      │    └── task.service.ts           → Servicio con BehaviorSubject o API mock
      │
      ├── store/                         → (opcional si usas NgRx)
      │    ├── task.actions.ts
      │    ├── task.reducer.ts
      │    └── task.effects.ts
      │
      ├── app.routes.ts                  → Rutas principales
      └── app.ts                         → Componente raíz standalone