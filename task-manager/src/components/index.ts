// Export all components for easy importing
export { NavComponent } from './nav/nav.component';
export { TaskCardComponent } from './task-card/task-card.component';
export { TaskColumnComponent } from './task-column/task-column.component';
export { TaskFormComponent } from './task-form/task-form.component';
export { TaskBoardComponent } from './task-board/task-board.component';

// Export types separately to avoid isolatedModules issues
export type { Task } from './task-card/task-card.component';
export type { Column } from './task-column/task-column.component';
