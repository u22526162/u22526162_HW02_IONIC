import { Component, OnInit, inject } from '@angular/core';
import { User, Workout, Exercise } from '../models/user.model';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../services/storage.service';
import { AuthenticationService } from '../services/authentication.service';
@Component({
  selector: 'app-workout-details',
  templateUrl: './workout-details.page.html',
  styleUrls: ['./workout-details.page.scss'],
  standalone: false,
})
export class WorkoutDetailsPage implements OnInit {
  workout!: Workout;
  private activatedRoute = inject(ActivatedRoute);
  private storageService = inject(StorageService);
  private authService = inject(AuthenticationService);
  private router = inject(Router);

  ngOnInit() {
    const workoutId = this.activatedRoute.snapshot.paramMap.get('id');
    if (workoutId) {
      const workout = this.storageService.getWorkoutById(workoutId);
      if (workout) this.workout = workout;
    }
  }
  navigateToWorkoutProgress(workoutId: string) {
    this.router.navigate(['/progress', { id: workoutId }]);
  }

  async markAsCompleted() {
    if (this.workout) {
      this.workout.progress = 'completed';
      this.workout.sessionsCompleted += 1;
      await this.saveWorkout();
    }
  }

  async resetProgress() {
    if (this.workout) {
      this.workout.progress = 'not started';
      this.workout.sessionsCompleted = 0;
      await this.saveWorkout();
    }
  }

  private async saveWorkout() {
    const user = await this.authService.getCurrentUser();
    if (user) {
      const updatedWorkouts = user.workouts.map(w =>
        w.id === this.workout.id ? this.workout : w
      );
      await this.authService.updateUserWorkouts(updatedWorkouts);
    }
  }
}
