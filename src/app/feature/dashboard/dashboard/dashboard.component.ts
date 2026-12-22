import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Route, Router } from '@angular/router';
import { user } from '../../../core/models/user-model';
import { AuthService } from '../../../core/service/auth/auth.service';
import { TaskService } from '../../../core/service/task.service';
import { Task, TaskRequest } from '../../../core/models/task.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [ReactiveFormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent {
  isDeleted=false
  private router=inject(Router)
  private authService=inject(AuthService)
  private taskService=inject(TaskService)
  private cdr=inject(ChangeDetectorRef)
  private fb=inject(FormBuilder)
  isLoading=false
  tasks:Task[]=[];

  user:user|null=null

  selectedTask:Task|null=null

  logout(){
    // localStorage.removeItem('token')
    // localStorage.removeItem('user')
    // this.router.navigate(['/login'])

    this.authService.logout()
    this.router.navigate(['/login'])
  }


   constructor(){
      this.user=this.authService.getUser()
      this.loadTask()
   }

   loadTask(){
    this.isLoading=true
   this.taskService.getAllTask().subscribe({
    next:(response)=> {
      this.isLoading=false
      this.tasks=response.data
      this.cdr.markForCheck()
    },
    error:(error)=> {
      console.log(error?.message)
    }
   })


}
createTask() {
  const taskRequest:TaskRequest={
    title: this.taskForm.get('title')?.value!,
    description:this.taskForm.get('description')?.value!,
    dueDate:this.taskForm.get('dueDate')?.value!
  }
  this.taskService.createTask(taskRequest).subscribe({
    next:(response)=>{
      console.log("Task Added Successfully")
      this.taskForm.reset({
        title:'',
        description:'',
        dueDate:''
      });
      this.loadTask()
      
    },
    error:(error)=>{
      console.log("Task Creation Failed",error)
    }
  })

}

viewTaskById(taskId:number){
  this.taskService.getTaskById(taskId).subscribe({
    next:(responss)=>{
      this.selectedTask=responss.data
      console.log("Task Details:",this.selectedTask)
      this.cdr.markForCheck()
    },
    error:(error)=>{
      console.log("Failed to Fetch the Task")
    }
  })
}

editTask(task:Task){
    this.selectedTask = task;

  this.taskForm.patchValue({
    title: task.title,
    description: task.description,
    dueDate: task.dueDate ?? ''
  });
  
}

updateTask(){
  if(this.taskForm.invalid || !this.selectedTask)
    return
  const taskRequest:TaskRequest={
    title:this.taskForm.value.title!,
    description:this.taskForm.value.description??"",
    dueDate:this.taskForm.value.dueDate||null
  }

  this.taskService.updateTask(this.selectedTask.id,taskRequest).subscribe({
    next:(response)=>{
      console.log("Updates Successfully",response)
      this.selectedTask=null
      this.taskForm.reset()
      this.loadTask()
    
    },
    error:(error)=>{
      console.log("Failed to Update",error)
    }
  })

}

deleteTask(taskId:number){
  this.taskService.deleteTask(taskId).subscribe({
    next:(response)=>{
      console.log("Task Deleted",response)
      this.loadTask()
        this.isDeleted=true
    },
    error:(error)=>{
      console.log("Deletion Failed",error)
    }
  })
  
}


taskForm=this.fb.group({
  title:['',Validators.required,Validators.maxLength(100)],
  description:[''],
  dueDate:['']
})
}
