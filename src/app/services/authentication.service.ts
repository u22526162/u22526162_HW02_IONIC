import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { BehaviorSubject } from 'rxjs';
import { User, Workout, Exercise } from '../models/user.model';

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
    const storage = new Storage();
    this._storage = await storage.create();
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

  public async logout(): Promise<void> {
    await this._storage?.remove('currentUser');
    this.currentUserSubject.next(null);
  }

  public async getCurrentUser(): Promise<User | null> {
    return await this._storage?.get('currentUser');
  }

  public async register(user: Omit<User,'workouts'>): Promise<void> {
    const users: User[] = (await this._storage?.get('users')) || [];

    if (users.some(u => u.email === user.email)) {
      throw new Error('Email already exists');
    }

    const newUser: User = {
      ...user,
      workouts: [],
    };

    users.push(newUser);
    await this._storage?.set('users', users);
  }

  public async getWorkouts(userEmail: string): Promise<Workout[]> {
    const users: User[] = (await this._storage?.get('users')) || [];
    const user = users.find(u => u.email === userEmail);
    return user?.workouts || [];
  }
}
