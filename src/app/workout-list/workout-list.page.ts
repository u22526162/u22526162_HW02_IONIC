import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../services/authentication.service';
import { User, Workout } from '../models/user.model';
@Component({
  selector: 'app-workout-list',
  templateUrl: './workout-list.page.html',
  styleUrls: ['./workout-list.page.scss'],
  standalone: false,
})
export class WorkoutListPage implements OnInit {
  public auth !: AuthenticationService;
  public userWorkouts !: Workout[];
  constructor() { }

  ngOnInit() {
  }

}
