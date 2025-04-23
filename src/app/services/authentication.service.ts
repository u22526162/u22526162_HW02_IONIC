import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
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
    this._storage = await new Storage().create();
    this.checkAuthState();
  }

  private async checkAuthState() {
    const user = await this._storage?.get('currentUser');
    this.currentUserSubject.next(user || null);
  }

  public async isLoggedIn(): Promise<boolean> {
    const user = await this._storage?.get('currentUser');
    return !!user;
  }

  public async logout(): Promise<void> {
    await this._storage?.remove('currentUser');
    this.currentUserSubject.next(null);
    await this._storage?.set('users', (await this._storage?.get('users')) || []);
  }

  public async clearStorage(): Promise<void> {
    await this._storage?.clear();
    this.currentUserSubject.next(null);
  }

  public async getCurrentUser(): Promise<User | null> {
    return await this._storage?.get('currentUser') ?? null;
  }

  public async getStoredUser(): Promise<User | null> {
    return await this._storage?.get('currentUser');
  }

  public async login(email: string, password: string): Promise<boolean> {
    const users: User[] = (await this._storage?.get('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      await this._storage?.set('currentUser', user);
      this.currentUserSubject.next(user);
      return true;
    }
    return false;
  }

  public async register(userData: Omit<User, 'workouts'>): Promise<void> {
    const users: User[] = (await this._storage?.get('users')) || [];

    if (users.some(u => u.email === userData.email)) {
      throw new Error('Email already exists');
    }

    const newUser: User = {
      ...userData,
      workouts: []
    };

    await this._storage?.set('users', [...users, newUser]);
    await this.login(newUser.email, newUser.password); // Auto-login after registration
  }

  public async addWorkout(userEmail: string, workout: Omit<Workout, 'id' | 'progress' | 'sessionsCompleted'>): Promise<void> {
    const users: User[] = (await this._storage?.get('users')) || [];
    const userIndex = users.findIndex(u => u.email === userEmail);

    if (userIndex > -1) {
      const newWorkout: Workout = {
        ...workout,
        id: Date.now().toString(),
        progress: 'not started',
        sessionsCompleted: 0
      };

      users[userIndex].workouts.push(newWorkout);
      await this._storage?.set('users', users);

      // Update current user if it's the logged-in user
      const currentUser = await this.getCurrentUser();
      if (currentUser?.email === userEmail) {
        this.currentUserSubject.next(users[userIndex]);
      }
    }
  }
}
