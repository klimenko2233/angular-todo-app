import { Injectable } from '@angular/core';
import {Observable, of} from 'rxjs';

import { Task } from '../models/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks: Task[] = [];
  private nextId = 1;

  constructor() { }

  getTasks(): Observable<Task[]> {
    return of(this.tasks);
  }

  addTask(title: string, priority: 'low' | 'medium' | 'high' = 'medium'): Observable<Task> {
    const newTask: Task = {
      id: this.nextId++,
      title,
      completed: false,
      createdAt: new Date(),
      priority,
    };
    this.tasks.push(newTask);
    return of(newTask);
  }

  deleteTask(id: number): Observable<void> {
    this.tasks = this.tasks.filter(task => task.id !== id);
    return of(void 0);
  }

  toggleTask(id: number): Observable<Task> {
    const task = this.tasks.find(task => task.id === id);
    if (task) {
      task.completed = !task.completed;
    }
    return of(task!);
  }
}
