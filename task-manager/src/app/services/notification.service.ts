import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarRef, SimpleSnackBar } from '@angular/material/snack-bar';

export interface NotificationConfig {
  message: string;
  action?: string;
  duration?: number;
  type?: 'success' | 'info' | 'warning' | 'error';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private snackBarRef: MatSnackBarRef<SimpleSnackBar> | null = null;

  constructor(private snackBar: MatSnackBar) {}

  showNotification(config: NotificationConfig): MatSnackBarRef<SimpleSnackBar> {
    const duration = config.duration || 5000;
    
    this.snackBarRef = this.snackBar.open(
      config.message,
      config.action || 'Close',
      {
        duration: config.action ? 0 : duration, // Keep open if action button exists
        panelClass: this.getPanelClass(config.type),
        horizontalPosition: 'right',
        verticalPosition: 'top'
      }
    );

    return this.snackBarRef;
  }

  showTaskCreated(taskTitle: string): MatSnackBarRef<SimpleSnackBar> {
    return this.showNotification({
      message: `Task "${taskTitle}" created successfully`,
      action: 'Undo',
      type: 'success'
    });
  }

  showTaskMoved(taskTitle: string, fromColumn: string, toColumn: string): MatSnackBarRef<SimpleSnackBar> {
    return this.showNotification({
      message: `Task "${taskTitle}" moved from ${fromColumn} to ${toColumn}`,
      action: 'Undo',
      type: 'info'
    });
  }

  showTaskDeleted(taskTitle: string): MatSnackBarRef<SimpleSnackBar> {
    return this.showNotification({
      message: `Task "${taskTitle}" deleted`,
      action: 'Undo',
      type: 'warning'
    });
  }

  showColumnAdded(columnTitle: string): MatSnackBarRef<SimpleSnackBar> {
    return this.showNotification({
      message: `Column "${columnTitle}" added successfully`,
      type: 'success'
    });
  }

  showColumnDeleted(columnTitle: string): MatSnackBarRef<SimpleSnackBar> {
    return this.showNotification({
      message: `Column "${columnTitle}" deleted`,
      action: 'Undo',
      type: 'warning'
    });
  }

  showDueDateReminder(taskTitle: string, daysUntilDue: number): MatSnackBarRef<SimpleSnackBar> {
    const message = daysUntilDue === 0 
      ? `Task "${taskTitle}" is due today!`
      : `Task "${taskTitle}" is due in ${daysUntilDue} day${daysUntilDue === 1 ? '' : 's'}`;
    
    return this.showNotification({
      message,
      type: 'warning'
    });
  }

  showError(message: string): MatSnackBarRef<SimpleSnackBar> {
    return this.showNotification({
      message,
      type: 'error'
    });
  }

  showSuccess(message: string): MatSnackBarRef<SimpleSnackBar> {
    return this.showNotification({
      message,
      type: 'success'
    });
  }

  showInfo(message: string): MatSnackBarRef<SimpleSnackBar> {
    return this.showNotification({
      message,
      type: 'info'
    });
  }

  private getPanelClass(type?: string): string[] {
    const baseClass = 'custom-snackbar';
    const typeClass = type ? `snackbar-${type}` : 'snackbar-info';
    return [baseClass, typeClass];
  }

  dismiss(): void {
    if (this.snackBarRef) {
      this.snackBarRef.dismiss();
    }
  }
}
