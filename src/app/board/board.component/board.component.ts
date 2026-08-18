/*import { Component } from '@angular/core';

@Component({
  selector: 'app-board.component',
  imports: [],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss',
})
export class BoardComponent {}
*/
import { Component, computed, inject, signal } from '@angular/core';
import { ColumnComponent } from '../../column/column.component/column.component';
import { BOARD_COLUMNS, NewTask, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { TaskFormComponent } from '../../task-form/task-form.component';
import { CdkDropListGroup } from '@angular/cdk/drag-drop';



@Component({
  selector: 'app-board',
  standalone: true,
  imports: [ColumnComponent, TaskFormComponent,CdkDropListGroup],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent {
  private readonly taskService = inject(TaskService);

  readonly columns = BOARD_COLUMNS;
  readonly searchTerm = signal('');
  readonly editingTask = signal<import('../../models/task.model').Task | null>(null);
  readonly filteredTasks = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();

    return this.taskService.tasks().filter((task) =>
      !query || `${task.title} ${task.description}`.toLowerCase().includes(query),
    );
  });

  tasksForStatus(status: TaskStatus) {
    return this.filteredTasks()
      .filter((task) => task.status === status)
      .sort((a, b) => a.position - b.position);
  }

  updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  moveTask(event: { taskId: string; status: TaskStatus; position: number }): void {
    this.taskService.moveTask(event.taskId, event.status, event.position);
  }

  deleteTask(taskId: string): void {
    this.taskService.deleteTask(taskId);
  }

  editTask(task: import('../../models/task.model').Task): void {
    this.editingTask.set(task);
  }

  updateTask(event: { id: string; changes: Partial<import('../../models/task.model').Task> }): void {
    this.taskService.updateTask(event.id, event.changes);
    this.editingTask.set(null);
  }

  cancelEditing(): void {
    this.editingTask.set(null);
  }

  addTask(task: NewTask): void {
    this.taskService.addTask(task);
  }
}


