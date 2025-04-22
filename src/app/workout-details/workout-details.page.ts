import { Component, OnInit } from '@angular/core';
import { User, Workout, Exercise } from '../models/user.model';
@Component({
  selector: 'app-workout-details',
  templateUrl: './workout-details.page.html',
  styleUrls: ['./workout-details.page.scss'],
  standalone: false,
})
export class WorkoutDetailsPage implements OnInit {
  public exercises !: Exercise[];
  public workout !: Workout;
  constructor() {
   }

  ngOnInit() {
    this.workout;

    this.exercises = this.workout.exercises;
  }

}
