import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewTask, Task } from '../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
})
export class TaskFormComponent implements OnChanges {
  @Input() editingTask: Task | null = null;
  @Output() taskCreated = new EventEmitter<NewTask>();
  @Output() taskUpdated = new EventEmitter<{ id: string; changes: Partial<Task> }>();
  @Output() cancelled = new EventEmitter<void>();

  readonly form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(240)],
    }),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editingTask']) {
      this.form.patchValue(this.editingTask ?? { title: '', description: '' });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const changes = {
      title: this.form.controls.title.value.trim(),
      description: this.form.controls.description.value.trim(),
    };

    if (this.editingTask) {
      this.taskUpdated.emit({ id: this.editingTask.id, changes });
    } else {
      this.taskCreated.emit({ ...changes, status: 'todo' });
    }

    this.cancel();
  }

  startEditing(task: Task | null): void {
    this.editingTask = task;
    this.form.patchValue(task ?? { title: '', description: '' });
  }

  cancel(): void {
    this.form.reset();
    this.cancelled.emit();
  }
}
