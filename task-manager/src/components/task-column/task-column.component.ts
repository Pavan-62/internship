import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDropList, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskCardComponent, Task } from '../task-card/task-card.component';

export interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

@Component({
  selector: 'app-task-column',
  standalone: true,
  imports: [CommonModule, TaskCardComponent, CdkDropList],
  templateUrl: './task-column.component.html',
  styleUrl: './task-column.component.css'
})
export class TaskColumnComponent {
  @Input() column!: Column;
  @Input() showNewTaskButton: boolean = false;
  @Output() newTaskClick = new EventEmitter<void>();
  @Output() taskMoved = new EventEmitter<{task: Task, fromColumnId: string, toColumnId: string, newIndex: number}>();

  onNewTaskClick(): void {
    this.newTaskClick.emit();
  }

  trackByTaskId(index: number, task: Task): string {
    return task.id;
  }

  onDrop(event: any): void {
    if (event.previousContainer === event.container) {
      // Reordering within the same column
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // Moving between columns
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      
      // Emit the move event for persistence
      const movedTask = event.container.data[event.currentIndex];
      this.taskMoved.emit({
        task: movedTask,
        fromColumnId: event.previousContainer.id,
        toColumnId: event.container.id,
        newIndex: event.currentIndex
      });
    }
  }

  canDrop(event: any): boolean {
    // Allow dropping in any column
    return true;
  }
}
