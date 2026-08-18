import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should add and delete a task', () => {
    service.addTask({
      title: 'Practice testing',
      description: 'Add a focused service test.',
      status: 'todo',
    });

    const addedTask = service.tasks().find(({ title }) => title === 'Practice testing');
    expect(addedTask).toBeTruthy();

    service.deleteTask(addedTask!.id);
    expect(service.tasks().some(({ id }) => id === addedTask!.id)).toBe(false);
  });

  it('should move a task and update its status', () => {
    const task = service.tasks().find(({ status }) => status === 'todo')!;

    service.moveTask(task.id, 'done', 0);

    const movedTask = service.tasks().find(({ id }) => id === task.id);
    expect(movedTask?.status).toBe('done');
    expect(movedTask?.position).toBe(0);
  });
});