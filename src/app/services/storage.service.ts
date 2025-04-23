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
        name: "Upper Body Strength",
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
        name: "Morning Cardio Blast",
        description: "A quick cardio session to boost metabolism and energy levels in the morning.",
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
        name: "Full Body Hybrid",
        description: "A mix of strength and cardio exercises for a full-body workout.",
        exercises: [
          { name: "Squats", sets: 4, reps: 10 },
          { name: "Burpees", sets: 3, reps: 15 },
          { name: "Pull-ups", sets: 3, reps: 8 }
        ],
        duration: 50,
        progress: "Not started",
        sessionsCompleted: 0,
        equipment: ["Pull-up Bar"]
      },
      {
        id: "4",
        name: "Leg Day",
        description: "A heavy lower-body workout to build leg strength and muscle endurance.",
        exercises: [
          { name: "Barbell Squats", sets: 5, reps: 5 },
          { name: "Romanian Deadlifts", sets: 4, reps: 8 },
          { name: "Calf Raises", sets: 3, reps: 15 }
        ],
        duration: 60,
        progress: "Not started",
        sessionsCompleted: 0,
        equipment: ["Barbell", "Weight Plates"]
      },
      {
        id: "5",
        name: "HIIT Circuit",
        description: "A high-intensity circuit blending cardio and bodyweight strength moves.",
        exercises: [
          { name: "Box Jumps", sets: 4, reps: 10 },
          { name: "Kettlebell Swings", sets: 3, reps: 20 },
          { name: "Push-ups", sets: 3, reps: 15 }
        ],
        duration: 40,
        progress: "In progress",
        sessionsCompleted: 0,
        equipment: ["Box", "Kettlebell", "Bodyweight"]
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
