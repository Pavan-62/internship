import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  hidePassword = true;
  isLoading = false;
  errorMessage = '';

  constructor(private router: Router) {}

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit() {
    this.errorMessage = '';
    this.isLoading = true;

    setTimeout(() => {
      const usersJson = localStorage.getItem('users');
      const users = usersJson ? JSON.parse(usersJson) : [];
      const found = users.find((u: any) => u.email === this.email && u.password === this.password);

      if (found) {
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem(
          'currentUser',
          JSON.stringify({ name: found.name, email: found.email })
        );
        this.router.navigate(['/board']);
      } else {
        this.errorMessage = 'Invalid email or password';
      }
      this.isLoading = false;
    }, 450);
  }
}
