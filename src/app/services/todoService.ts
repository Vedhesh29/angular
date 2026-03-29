import { Injectable } from '@angular/core';
import { TodoItem } from '../model/todo.type'

@Injectable({
  providedIn: 'root',
})
export class todoService {
  todoItems: Array<TodoItem> = [{
    title: 'groceries',
    id: 0,
    userId: 1,
    completed: false
  }, {
    title: 'car wash',
    id: 1,
    userId: 1,
    completed: false
  },

]
}
