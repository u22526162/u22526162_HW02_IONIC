import { Injectable } from '@angular/core';
import { Workout, Exercise } from '../models/user.model';
@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private defaultWorkoutsList !: Workout[];

  public async getInitialWorkouts() : Promise<Workout[]> {
    return this.defaultWorkoutsList;
  }

  constructor() {
    this.defaultWorkoutsList = [
      {
        id: "1",
        name: "Muscle Gain Program",
        description: "A strength-focused workout targeting chest, shoulders, and back muscles.",
        exercises: [
          { name: "Bench Press", sets: 4, reps: 8 },
          { name: "Shoulder Press", sets: 3, reps: 10 },
          { name: "Bent Over Rows", sets: 3, reps: 12 }
        ],
        duration: 45,
        progress: "Not started",
        sessionsCompleted: 3,
        equipment: ["Barbell", "Bench", "Dumbbells"]
      },
      {
        id: "2",
        name: "Weight Loss Program",
        description: "A quick cardio session to boost metabolism to promote weight loss.",
        exercises: [
          { name: "Treadmill Running", sets: 1, reps: 1 },
          { name: "Jump Rope", sets: 3, reps: 50 }
        ],
        duration: 30,
        progress: "In progress",
        sessionsCompleted: 0,
        equipment: ["Treadmill", "Jump Rope"]
      },
      {
        id: "3",
        name: "Cardio Program",
        description: "Cardio with basic strength training",
        exercises: [
          { name: "Squats", sets: 4, reps: 10 },
          { name: "Burpees", sets: 3, reps: 15 },
          { name: "Pull-ups", sets: 3, reps: 8 },
          { name: "100m sprint", sets: 4, reps: 1 },
        ],
        duration: 50,
        progress: "Not started",
        sessionsCompleted: 0,
        equipment: [ "Running track", "Pull-up Bar"]
      }
    ]
  }

  updateWorkout(workoutId: string, updates: Partial<Workout>) {
    const workout = this.defaultWorkoutsList.find(w => w.id === workoutId);
    if (workout) {
      Object.assign(workout, updates);
    }
  }

  public getWorkoutById(id: string): Workout | undefined {
    return this.defaultWorkoutsList.find(w => w.id === id);
  }
}
