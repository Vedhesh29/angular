import { Component, inject, OnInit } from '@angular/core';
import { todoService } from '../services/todoService'

@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos implements OnInit{
  todoService = inject(todoService);
}
