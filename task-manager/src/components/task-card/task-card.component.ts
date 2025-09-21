import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDrag, CdkDragPreview, CdkDragPlaceholder } from '@angular/cdk/drag-drop';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
}

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule, CdkDrag, CdkDragPreview, CdkDragPlaceholder],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css'
})
export class TaskCardComponent {
  @Input() task!: Task;

  getPriorityColor(): string {
    switch (this.task.priority) {
      case 'high':
        return '#FF6B6B';
      case 'medium':
        return '#FFA726';
      case 'low':
        return '#4E9F3D';
      default:
        return '#4E9F3D';
    }
  }

  getPriorityLabel(): string {
    return this.task.priority.charAt(0).toUpperCase() + this.task.priority.slice(1);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  }
}
