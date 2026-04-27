import {Task, TaskStatus} from './task.model';

export interface Column {
    name: TaskStatus,
    tasks: Task[]
}
