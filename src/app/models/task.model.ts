export type TaskStatus = 'todo' | 'inProgress' | 'done';

export interface Task {
	id: string;
	title: string;
	description: string;
	status: TaskStatus;
	position: number;
}

export type NewTask = Omit<Task, 'id' | 'position'>;

export interface BoardColumn {
	id: TaskStatus;
	title: string;
}

export const BOARD_COLUMNS: BoardColumn[] = [
	{ id: 'todo', title: 'To Do' },
	{ id: 'inProgress', title: 'In Progress' },
	{ id: 'done', title: 'Done' },
];
