import { Injectable, signal } from '@angular/core';
import { NewTask, Task, TaskStatus } from '../models/task.model';

const STORAGE_KEY = 'kanban-board.tasks';

const INITIAL_TASKS: Task[] = [
	{
		id: 'task-1',
		title: 'Review Angular signals',
		description: 'Practice writable signals and computed values.',
		status: 'todo',
		position: 0,
	},
	{
		id: 'task-2',
		title: 'Build the board layout',
		description: 'Create the three-column responsive layout.',
		status: 'inProgress',
		position: 0,
	},
	{
		id: 'task-3',
		title: 'Write first tests',
		description: 'Cover the service and the main board behavior.',
		status: 'done',
		position: 0,
	},
];

@Injectable({ providedIn: 'root' })
export class TaskService {
	private readonly tasksState = signal<Task[]>(this.loadTasks());

	readonly tasks = this.tasksState.asReadonly();

	addTask(task: NewTask): void {
		const tasks = this.tasksState();
		const position = tasks.filter(({ status }) => status === task.status).length;
		this.updateTasks([
			...tasks,
			{ ...task, id: crypto.randomUUID(), position },
		]);
	}

	updateTask(id: string, changes: Partial<Omit<Task, 'id'>>): void {
		this.updateTasks(
			this.tasksState().map((task) =>
				task.id === id ? { ...task, ...changes } : task,
			),
		);
	}

	deleteTask(id: string): void {
		this.updateTasks(this.tasksState().filter((task) => task.id !== id));
	}

	moveTask(id: string, status: TaskStatus, targetPosition: number): void {
		const sourceTasks = this.tasksState();
		const task = sourceTasks.find((item) => item.id === id);

		if (!task) {
			return;
		}

		const remainingTasks = sourceTasks.filter((item) => item.id !== id);
		const destinationTasks = remainingTasks
			.filter((item) => item.status === status)
			.sort((a, b) => a.position - b.position);
		const position = Math.max(0, Math.min(targetPosition, destinationTasks.length));

		destinationTasks.splice(position, 0, { ...task, status });

		const destinationIds = new Set(destinationTasks.map(({ id: taskId }) => taskId));
		const otherTasks = remainingTasks.filter(({ id: taskId }) => !destinationIds.has(taskId));
		const normalizedDestination = destinationTasks.map((item, index) => ({
			...item,
			position: index,
		}));

		this.updateTasks([...otherTasks, ...normalizedDestination]);
	}

	private updateTasks(tasks: Task[]): void {
		const normalizedTasks = this.normalizePositions(tasks);
		this.tasksState.set(normalizedTasks);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedTasks));
	}

	private loadTasks(): Task[] {
		try {
			const storedTasks = localStorage.getItem(STORAGE_KEY);
			return storedTasks ? this.normalizePositions(JSON.parse(storedTasks)) : INITIAL_TASKS;
		} catch {
			return INITIAL_TASKS;
		}
	}

	private normalizePositions(tasks: Task[]): Task[] {
		return (Array.isArray(tasks) ? tasks : []).reduce<Task[]>((result, task) => {
			const columnTasks = result.filter(({ status }) => status === task.status);
			result.push({ ...task, position: columnTasks.length });
			return result;
		}, []);
	}
}
