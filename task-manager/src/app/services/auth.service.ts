import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USERS_KEY = 'kanban-users';
  private readonly LOGGED_IN_KEY = 'kanban-logged-in';
  private readonly CURRENT_USER_KEY = 'kanban-current-user';

  // Reactive state
  public isLoggedIn = signal<boolean>(false);
  public currentUser = signal<User | null>(null);

  constructor(private router: Router) {
    this.initializeAuthState();
  }

  private initializeAuthState(): void {
    const loggedIn = localStorage.getItem(this.LOGGED_IN_KEY) === 'true';
    const currentUserStr = localStorage.getItem(this.CURRENT_USER_KEY);
    
    if (loggedIn && currentUserStr) {
      try {
        const user = JSON.parse(currentUserStr);
        this.isLoggedIn.set(true);
        this.currentUser.set(user);
      } catch (error) {
        console.error('Error parsing current user from localStorage:', error);
        this.logout();
      }
    }
  }

  signup(userData: { name: string; email: string; password: string }): { success: boolean; message: string } {
    const users = this.getUsers();
    
    // Check if user already exists
    if (users.find(user => user.email === userData.email)) {
      return { success: false, message: 'User with this email already exists' };
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      password: userData.password, // In real app, this would be hashed
      createdAt: new Date()
    };

    users.push(newUser);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));

    return { success: true, message: 'User created successfully' };
  }

  login(email: string, password: string): { success: boolean; message: string; user?: User } {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }

    // Set logged in state
    localStorage.setItem(this.LOGGED_IN_KEY, 'true');
    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));
    
    this.isLoggedIn.set(true);
    this.currentUser.set(user);

    return { success: true, message: 'Login successful', user };
  }

  logout(): void {
    localStorage.removeItem(this.LOGGED_IN_KEY);
    localStorage.removeItem(this.CURRENT_USER_KEY);
    
    this.isLoggedIn.set(false);
    this.currentUser.set(null);
    
    this.router.navigate(['/login']);
  }

  private getUsers(): User[] {
    const usersStr = localStorage.getItem(this.USERS_KEY);
    return usersStr ? JSON.parse(usersStr) : [];
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn();
  }

  getCurrentUser(): User | null {
    return this.currentUser();
  }
}
