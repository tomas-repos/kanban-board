import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CdkDrag, CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskCardComponent } from '../../task-card/task-card.component/task-card.component';

export interface TaskDropEvent {
  taskId: string;
  status: TaskStatus;
  position: number;
}

@Component({
  selector: 'app-column',
  standalone: true,
  imports: [CdkDrag, CdkDropList, TaskCardComponent],
  templateUrl: './column.component.html',
  styleUrl: './column.component.scss',
})
export class ColumnComponent {
  @Input({ required: true }) title = '';
  @Input({ required: true }) status: TaskStatus = 'todo';
  @Input() tasks: Task[] = [];
  @Output() taskDropped = new EventEmitter<TaskDropEvent>();
  @Output() taskEdited = new EventEmitter<Task>();
  @Output() taskDeleted = new EventEmitter<string>();

  drop(event: CdkDragDrop<Task[]>): void {
    const task = event.item.data as Task;
    this.taskDropped.emit({
      taskId: task.id,
      status: this.status,
      position: event.currentIndex,
    });
  }
}
