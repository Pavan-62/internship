import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {
  @Output() saveTask = new EventEmitter<Task>();
  @Output() cancelForm = new EventEmitter<void>();

  task: Partial<Task> = {
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium'
  };

  priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' }
  ];

  onSubmit(): void {
    if (this.task.title && this.task.description && this.task.dueDate && this.task.priority) {
      const newTask: Task = {
        id: Date.now().toString(), // Simple ID generation for Milestone 1
        title: this.task.title,
        description: this.task.description,
        dueDate: this.task.dueDate,
        priority: this.task.priority
      };
      this.saveTask.emit(newTask);
      this.resetForm();
    }
  }

  onCancel(): void {
    this.cancelForm.emit();
    this.resetForm();
  }

  private resetForm(): void {
    this.task = {
      title: '',
      description: '',
      dueDate: '',
      priority: 'medium'
    };
  }
}
