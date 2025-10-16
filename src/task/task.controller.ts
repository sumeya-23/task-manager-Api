import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { getTaskFilterDto } from './dto/get-tasks-filter.dto';
import { TaskStatus } from './task.model';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}
@Post()
  createTask(@Body() createTaskDto: CreateTaskDto) {
    return this.taskService.createTask(createTaskDto);
  }

 
  
  @Get()
  getAllTasks() {
    return this.taskService.getAllTasks();
  }

  @Get(':id')
  getTasksbyId(@Param('id') id: string) {
    return this.taskService.getTasksbyId(id);
  }

  

  @Delete(':id')
  deleteTasks(@Param('id') id: string) {
    return this.taskService.deleteTasks(id);
  }
 
 
@Patch(':id/status')
updateTaskStatus(
  @Param('id') id: string,
  @Body() updateTaskStatusDto: UpdateTaskStatusDto,
) {
  return this.taskService.updateTaskStatus(id, updateTaskStatusDto);
}


@Get()
getFilteredTasks(@Query()filterDto:getTaskFilterDto){
return this.taskService.getFilteredTasks(filterDto)
} 
}
