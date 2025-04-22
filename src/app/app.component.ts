import { Component } from '@angular/core';
import { AuthenticationService } from './services/authentication.service';
import { Router } from '@angular/router';
import { User } from './models/user.model';
import { Icon } from 'ionicons/dist/types/components/icon/icon';
import { inject } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  public isLoggedIn!: boolean;
  public currentUser !: User | null;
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
  }
  private get authService(): AuthenticationService {
    return inject(AuthenticationService);
  }

  private get router(): Router {
    return inject(Router);
  }
  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    this.authService.getCurrentUser().then(user => {
      this.currentUser = user;
    });  }

  appLogout() {
    this.authService.logout();
    this.currentUser = null;

  }
}
