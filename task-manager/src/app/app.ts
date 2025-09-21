import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavComponent } from '../components/nav/nav.component';
import { BoardService } from './services/board.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'Kanban Flow';

  constructor(private boardService: BoardService) {}

  onAddTask(): void {
    this.boardService.triggerAddTask();
  }

  onAddColumn(): void {
    this.boardService.triggerAddColumn();
  }
}
