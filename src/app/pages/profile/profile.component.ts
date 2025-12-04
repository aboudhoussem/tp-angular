import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterModule], 
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  username = '';
  email = '';
  joinedDate = '';
  currentYear = new Date().getFullYear();

  constructor(private router: Router) {}

  ngOnInit() {
    const user = localStorage.getItem('user');
    if (user) {
      const data = JSON.parse(user);
      this.username = data.name;
      this.email = data.email;
      this.joinedDate = data.joinedDate || 'Unknown';
    }
  }

  logout() {
    localStorage.removeItem('loggedIn');
    this.router.navigate(['/login']);
  }
}
