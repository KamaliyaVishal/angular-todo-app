export interface TaskModel {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;  
}

export interface AddNewTaskModel {
  title: string;
  summary: string;
  dueDate: string;  
}
