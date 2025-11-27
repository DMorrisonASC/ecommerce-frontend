import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService, RegisterUserRequest } from '../services/user.service';

@Component({
  selector: 'app-create-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-user.html',
  styleUrls: ['./create-user.scss']
})
export class CreateUserComponent {
  newUser: RegisterUserRequest = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  onCreateUser(): void {
    this.userService.createUser(this.newUser).subscribe({
      next: (user) => {
        console.log('User created successfully:', user);
        this.newUser = { name: '', email: '', password: '' };
        alert('User created successfully!');
      },
      error: (error) => {
        console.error('Error creating user:', error);
        alert('Error creating user. Please try again.');
      }
    });
  }

  navigateToManageUsers(): void {
    this.router.navigate(['/manage-users']);
  }
}
