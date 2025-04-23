export interface User {
  email: string;
  name: string;
  password: string;
  workouts: Workout[];
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  exercises: Exercise[];
  duration: number;
  progress: 'Not started' | 'In progress' | 'Completed';
  sessionsCompleted: number;
  equipment : string[];
}

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
}
