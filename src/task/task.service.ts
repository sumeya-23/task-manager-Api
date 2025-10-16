import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { randomUUID } from 'crypto';
import { getTaskFilterDto } from './dto/get-tasks-filter.dto';
import { TaskStatus } from './task.model';
import { Task } from './entities/task.entity';
 

@Injectable()
export class TaskService {
  private tasks: Task[] = [
    { id: '1', title: 'Study NestJS', description: 'Learn modules, controllers, and services', status: TaskStatus.IN_PROGRESS },
    { id: '2', title: 'Build API', description: 'Create a CRUD API for tasks', status: TaskStatus.DONE },
  ];

 createTask(createTaskDto: CreateTaskDto): Task {
    const { title, description } = createTaskDto; // 

    const task: Task = {
      id: randomUUID(),
      title,
      description,
      status: TaskStatus.PENDING,
    };

    this.tasks.push(task);
    return task;
  }


  




  getAllTasks() {
    return this.tasks;
  }



  getTasksbyId(id: string) {
    const task = this.tasks.find(taskItem => taskItem.id === id);
    if (!task) {
      throw new NotFoundException(`task with ID ${id} not found`);
    }
    return task;
  }

  
   deleteTasks(id: string) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) throw new NotFoundException(`Task with ID ${id} not found`);
    this.tasks.splice(index, 1);
    return { message: 'Task deleted successfully' };
  }

updateTaskStatus(id: string, updateTaskStatusDto: UpdateTaskStatusDto) {
  const { status } = updateTaskStatusDto;
  const task = this.getTasksbyId(id);
  task.status = status;
  return task;
}


getFilteredTasks(filterDto: getTaskFilterDto) {
    const { status, search } = filterDto;
    let filteredTasks = this.tasks;

    if (status) {
      filteredTasks = filteredTasks.filter(t => t.status === status);
    }

    if (search) {
      
      filteredTasks = filteredTasks.filter(t => t.title || t.description);
    }

    return filteredTasks;
  }
}