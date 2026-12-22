export type TaskStatus='TODO'|'IN_PROGRESS'|'COMPLETED'
export interface Task{
    id:number,
    title:string,
    description:string,
    status:TaskStatus,
    dueDate:string|null,
    createdAt:string,
    updatedAt:string
}


export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface TaskRequest {
  title: string;
  description: string;
  dueDate: string | null;
}