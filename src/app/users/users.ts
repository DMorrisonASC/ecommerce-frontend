import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { UserService, User, UpdateUserRequest } from '../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.scss']
})
export class UsersComponent implements OnInit {
  users$!: Observable<User[]>;
  selectedUser: User | null = null;
  sortField: string = 'name';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.users$ = this.userService.getAllUsers(this.sortField);
  }

  onSortChange(event: any): void {
    const sortValue = event.target.value;
    this.sortField = sortValue;
    this.loadUsers();
  }

  onSelectUser(user: User): void {
    this.selectedUser = { ...user };
  }

  onUpdateUser(): void {
    if (this.selectedUser && this.selectedUser.id) {
      const updateData: UpdateUserRequest = {
        name: this.selectedUser.name,
        email: this.selectedUser.email
      };

      this.userService.updateUser(this.selectedUser.id, updateData).subscribe({
        next: (updatedUser) => {
          this.loadUsers();
          this.selectedUser = null;
        },
        error: (error) => {
          console.error('Error updating user:', error);
        }
      });
    }
  }

  onDeleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: (deletedUser) => {
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error deleting user:', error);
        }
      });
    }
  }

  navigateToCreateUser(): void {
    this.router.navigate(['/create-user']);
  }
}
