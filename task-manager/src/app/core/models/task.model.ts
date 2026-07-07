export enum TaskStatus {
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  DONE = 'Done'
}

export interface User {
  id: number;
  username: string;
  email: string;

}

export interface Task{
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    creator?: User;
    assignee?: User;
}
