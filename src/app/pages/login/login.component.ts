import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterLink], 
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private router: Router) {}

  onLogin() {
    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
      alert('No account found. Please register.');
      return;
    }

    const user = JSON.parse(storedUser);

    if (user.email === this.email && user.password === this.password) {
      localStorage.setItem('loggedIn', 'true');
      this.router.navigate(['/home']);
    } else {
      alert('Invalid email or password');
    }
  }
}
