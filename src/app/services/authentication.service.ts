import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User, Workout } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private _storage: Storage | null = null;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.initStorage();
  }

  private async initStorage() {
    this.checkAuthState();
  }

  private async checkAuthState() {
  }

  public async isLoggedIn(): Promise<boolean> {
    return false;
  }

  public async logout(): Promise<void> {

  }

  public async clearStorage(): Promise<void> {

  }

  public async getCurrentUser(): Promise<User | null> {
    return null
  }

  public async getStoredUser(): Promise<User | null> {
    return null;
  }

  public async login(email: string, password: string): Promise<boolean> {
    return false;
  }

  public async register(userData: Omit<User, 'workouts'>): Promise<void> {

  }
}
