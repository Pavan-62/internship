import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { TaskColumnComponent, Column } from '../task-column/task-column.component';
import { TaskFormComponent } from '../task-form/task-form.component';
import { Task } from '../task-card/task-card.component';
import { NotificationService } from '../../app/services/notification.service';
import { BoardService } from '../../app/services/board.service';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, TaskColumnComponent, TaskFormComponent, FormsModule],
  templateUrl: './task-board.component.html',
  styleUrl: './task-board.component.css'
})
export class TaskBoardComponent implements OnInit, OnDestroy {
  showTaskForm = false;
  showAddColumnForm = false;
  newColumnTitle = '';
  private subscriptions: Subscription[] = [];

  constructor(
    private notificationService: NotificationService,
    private boardService: BoardService
  ) {}
  
  columns: Column[] = [
    {
      id: 'todo',
      title: 'To-Do',
      color: '#7077A1',
      tasks: [
        {
          id: '1',
          title: 'Design User Interface',
          description: 'Create wireframes and mockups for the new dashboard',
          dueDate: '2025-01-15',
          priority: 'high'
        },
        {
          id: '2',
          title: 'Setup Development Environment',
          description: 'Install required tools and configure workspace',
          dueDate: '2025-01-10',
          priority: 'medium'
        }
      ]
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      color: '#76ABAE',
      tasks: [
        {
          id: '3',
          title: 'Database Schema Design',
          description: 'Design and implement database structure for user management',
          dueDate: '2025-01-20',
          priority: 'high'
        }
      ]
    },
    {
      id: 'completed',
      title: 'Completed',
      color: '#B4D4FF',
      tasks: [
        {
          id: '4',
          title: 'Project Setup',
          description: 'Initialize Angular project and configure basic structure',
          dueDate: '2025-01-05',
          priority: 'low'
        },
        {
          id: '5',
          title: 'Requirements Analysis',
          description: 'Gather and document project requirements',
          dueDate: '2025-01-03',
          priority: 'medium'
        }
      ]
    }
  ];

  ngOnInit(): void {
    this.loadFromLocalStorage();
    
    // Subscribe to navbar events
    this.subscriptions.push(
      this.boardService.addTask$.subscribe(() => {
        this.onAddTaskFromNav();
      })
    );
    
    this.subscriptions.push(
      this.boardService.addColumn$.subscribe(() => {
        this.onAddColumnFromNav();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  onNewTaskClick(): void {
    this.showTaskForm = true;
  }

  onAddTaskFromNav(): void {
    this.showTaskForm = true;
  }

  onAddColumnFromNav(): void {
    this.showAddColumnForm = true;
  }

  onSaveTask(task: Task): void {
    // Add to the first column (To-Do)
    this.columns[0].tasks.push(task);
    this.showTaskForm = false;
    this.saveToLocalStorage();
    this.notificationService.showTaskCreated(task.title);
  }

  onCancelForm(): void {
    this.showTaskForm = false;
  }

  onTaskMoved(event: {task: Task, fromColumnId: string, toColumnId: string, newIndex: number}): void {
    // The task has already been moved in the UI by the CDK
    // We just need to save the state and show notification
    this.saveToLocalStorage();
    
    const fromColumn = this.columns.find(col => col.id === event.fromColumnId);
    const toColumn = this.columns.find(col => col.id === event.toColumnId);
    
    if (fromColumn && toColumn) {
      this.notificationService.showTaskMoved(
        event.task.title, 
        fromColumn.title, 
        toColumn.title
      );
    }
  }

  onAddColumn(): void {
    if (this.newColumnTitle.trim()) {
      const newColumn: Column = {
        id: `column-${Date.now()}`,
        title: this.newColumnTitle.trim(),
        color: this.getRandomColor(),
        tasks: []
      };
      this.columns.push(newColumn);
      this.newColumnTitle = '';
      this.showAddColumnForm = false;
      this.saveToLocalStorage();
      this.notificationService.showColumnAdded(newColumn.title);
    }
  }

  onDeleteColumn(columnId: string): void {
    const columnToDelete = this.columns.find(col => col.id === columnId);
    if (confirm('Are you sure you want to delete this column? All tasks will be lost.')) {
      this.columns = this.columns.filter(col => col.id !== columnId);
      this.saveToLocalStorage();
      if (columnToDelete) {
        this.notificationService.showColumnDeleted(columnToDelete.title);
      }
    }
  }

  onCancelAddColumn(): void {
    this.newColumnTitle = '';
    this.showAddColumnForm = false;
  }

  private getRandomColor(): string {
    const colors = ['#7077A1', '#76ABAE', '#B4D4FF', '#FFB6C1', '#98FB98', '#DDA0DD', '#F0E68C', '#FFA07A'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('kanban-board', JSON.stringify(this.columns));
  }

  private loadFromLocalStorage(): void {
    const saved = localStorage.getItem('kanban-board');
    if (saved) {
      try {
        this.columns = JSON.parse(saved);
      } catch (error) {
        console.error('Error loading from localStorage:', error);
        // Keep default data if loading fails
      }
    }
  }
}
