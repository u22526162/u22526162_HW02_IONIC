import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from './services/authentication.service';
import { Router } from '@angular/router';
import { User } from './models/user.model';
import { Icon } from 'ionicons/dist/types/components/icon/icon';
import { inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {
  public isLoggedIn!: boolean;
  public currentUser !: User | null;
  public authService = inject(AuthenticationService);
  private router = inject(Router);
  public LoggedInAppPages = [

    { title: 'Workouts', url: '/workout-list', icon: 'barbell' },
    { title: 'Progress', url: '/progress', icon: 'trending-up'},
    { title: 'Log out', url: '/login', icon: 'log-out', click: () => this.appLogout() },
  ];
  public LoggedOutAppPages = [
    {title: 'Login', url: '/login', icon: 'log-in'},
    {title: 'Sign Up', url: '/sign-up', icon: 'document-text'},
  ];
  constructor() {
    this.authService.clearStorage();
  }


  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isLoggedIn = !!user;
    });

    const storedUser = this.authService.getStoredUser();
    if (storedUser !== null) {
      this.authService.logout();
    }
  }

  appLogout() {
    this.authService.logout();
    //this.currentUser = null;
    this.router.navigate(['/login']);
  }
}
