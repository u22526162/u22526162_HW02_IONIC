import { Component, OnInit, inject } from '@angular/core';
import { AuthenticationService } from '../services/authentication.service';
import { User, Workout } from '../models/user.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-workout-list',
  templateUrl: './workout-list.page.html',
  styleUrls: ['./workout-list.page.scss'],
  standalone: false,
})
export class WorkoutListPage implements OnInit {
  userWorkouts: Workout[] = [];
  private authService = inject(AuthenticationService);
  private router = inject(Router);

  async ngOnInit() {
    const user = await this.authService.getCurrentUser();
    if (user) {
      this.userWorkouts = user.workouts;
    }
  }

  navigateToWorkoutDetails(workoutId: string) {
    this.router.navigate(['/workout-details', { id: workoutId }]);
  }

  navigateToProgress(workoutId: string) {
    this.router.navigate(['/progress', { id: workoutId }]);
  }
}
