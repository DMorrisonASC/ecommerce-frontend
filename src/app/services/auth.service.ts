import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {BehaviorSubject, catchError, Observable, switchMap, tap} from 'rxjs';
import { environment } from '../../environments/environment';

interface LoginCredentials {
  username: string;
  password: string;
}

interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {
    // Check if user is already logged in on service initialization
    this.checkCurrentUser();
  }

  // auth.service.ts
  login(credentials: LoginCredentials): Observable<any> {
    const body = new URLSearchParams();
    body.set('username', credentials.username);
    body.set('password', credentials.password);

    return this.http.post(`${this.apiUrl}/login`, body.toString(), {
      withCredentials: true,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      observe: 'response'
    }).pipe(
      switchMap(response => {
        if (response.status === 200) {
          // Login successful, now fetch user
          return this.http.get<User>(`${this.apiUrl}/users/current`, {
            withCredentials: true
          }).pipe(
            tap(user => {
              this.currentUserSubject.next(user);
            })
          );
        }
        throw new Error('Login failed');
      }),
      catchError(error => {
        console.error('Login error:', error);
        throw error;
      })
    );
  }

  logout(): void {
    localStorage.removeItem('jsessionId');
    this.currentUserSubject.next(null);
  }

  fetchCurrentUser(): void {
    this.http.get<User>(`${this.apiUrl}/users/current`, {
      withCredentials: true
    }).subscribe({
      next: (user) => {
        this.currentUserSubject.next(user);
      },
      error: () => {
        this.currentUserSubject.next(null);
      }
    });
  }

  checkCurrentUser(): void {
    if (localStorage.getItem('jsessionId')) {
      this.fetchCurrentUser();
    }
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Add this method to AuthService for debugging
  debugLogin(credentials: LoginCredentials): void {
    console.log('Attempting login with:', credentials);

    this.http.post(`${this.apiUrl}/login`,
      `username=${credentials.username}&password=${credentials.password}`,
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        observe: 'response'
      }
    ).subscribe({
      next: (response) => {
        console.log('Login response:', response);
        console.log('Headers:', response.headers);
        console.log('Status:', response.status);

        // Check if JSESSIONID is in cookies
        const cookies = document.cookie;
        console.log('Cookies:', cookies);
      },
      error: (error) => {
        console.error('Login error response:', error);
      }
    });
  }
}
