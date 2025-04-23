import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User, Workout } from '../models/user.model';
import { StorageService } from './storage.service';
@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private defaultWorkouts = inject(StorageService);
  constructor() {
    this.initStorage();
  }

  private async initStorage() {
    this.checkAuthState();
  }

  private async checkAuthState() {
    const user : User | null = await this.getFromLocalStorage('currentUser');
    this.currentUserSubject.next(user);
  }

  public async isLoggedIn(): Promise<boolean> {
    return !!this.getFromLocalStorage('currentUser');
  }

  public async logout(): Promise<void> {
    this.removeFromLocalStorage('currentUser');
    this.currentUserSubject.next(null);
  }

  // public async clearStorage(): Promise<void> {
  // }

  public async getCurrentUser(): Promise<User | null> {
    return this.getFromLocalStorage('currentUser');
  }

  public async getStoredUser(): Promise<User | null> {
    return null;
  }

  public async login(email: string, password: string): Promise<boolean> {
    const users: User[] = this.getFromLocalStorage('users') || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      this.saveToLocalStorage('currentUser', user);
      this.currentUserSubject.next(user);
      return true;
    }
    return false;
  }

  public async register(userData: Omit<User, 'workouts'>): Promise<void> {
    const users: User[] = this.getFromLocalStorage('users') || [];

    if (users.some(u => u.email === userData.email)) {
      throw new Error('Email already exists');
    }

    const workouts = await this.defaultWorkouts.getInitialWorkouts();
    const newUser: User = {
      ...userData,
      workouts
    };

    this.saveToLocalStorage('users', [...users, newUser]);
    this.saveToLocalStorage('currentUser', newUser);
    this.currentUserSubject.next(newUser);
  }

  private getFromLocalStorage<T>(key: string): T | null {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }

  private saveToLocalStorage(key: string, value: any): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  private removeFromLocalStorage(key: string): void {
    localStorage.removeItem(key);
  }
}
