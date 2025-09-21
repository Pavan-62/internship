import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BoardService {
  private addTaskSubject = new Subject<void>();
  private addColumnSubject = new Subject<void>();

  addTask$ = this.addTaskSubject.asObservable();
  addColumn$ = this.addColumnSubject.asObservable();

  triggerAddTask(): void {
    this.addTaskSubject.next();
  }

  triggerAddColumn(): void {
    this.addColumnSubject.next();
  }
}


