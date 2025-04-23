import { Component, OnInit, inject } from '@angular/core';
import { User, Workout, Exercise } from '../models/user.model';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../services/storage.service';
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
}
