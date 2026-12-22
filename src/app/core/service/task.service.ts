import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiResponse, Task, TaskRequest } from '../models/task.model';
import { take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private http=inject(HttpClient)
  private apiUrl='http://localhost:8081/api/tasks'
  getAllTask(){
     return this.http.get<ApiResponse<Task[]>>(this.apiUrl)
  }

  createTask(taskRequest:TaskRequest){
    return this.http.post<ApiResponse<Task>>(`${this.apiUrl}/add`,taskRequest);
  }
  getTaskById(taskId: number) {
return this.http.get<ApiResponse<Task>>(`${this.apiUrl}/${taskId}`);
}

  updateTask(taskId: number, taskRequest: TaskRequest) {
return this.http.put<ApiResponse<Task>>(`${this.apiUrl}/update/${taskId}`,taskRequest);
}

deleteTask(taskId: number) {
return this.http.delete(`${this.apiUrl}/${taskId}`,{
  responseType:'text'
});
}


}
