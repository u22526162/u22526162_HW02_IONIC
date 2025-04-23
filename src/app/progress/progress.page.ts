import { Component, OnInit, inject } from '@angular/core';
import { User, Workout, Exercise } from '../models/user.model';
import { ActivatedRoute } from '@angular/router';
import { StorageService } from '../services/storage.service';
@Component({
  selector: 'app-progress',
  templateUrl: './progress.page.html',
  styleUrls: ['./progress.page.scss'],
  standalone: false,
})
export class ProgressPage implements OnInit {
  workout!: Workout;
  private activatedRoute = inject(ActivatedRoute);
  private storageService = inject(StorageService);

  ngOnInit() {
    const workoutId = this.activatedRoute.snapshot.paramMap.get('id');
    if (workoutId) {
      const workout = this.storageService.getWorkoutById(workoutId);
      if (workout) this.workout = workout;
    }
  }
}
