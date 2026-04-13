/**
 * StepRecord Model
 * Represents a daily step record in the database
 */
export interface StepRecord {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD format
  stepCount: number;
  goalSteps: number;
  calories: number;
  distance: number; // in kilometers
  startTime: number; // timestamp
  endTime: number; // timestamp
  createdAt: number; // firebase timestamp
  updatedAt: number; // firebase timestamp
}

/**
 * User Profile Model
 */
export interface UserProfile {
  id: string;
  uid: string; // Firebase UID
  name: string;
  email: string;
  dailyGoal: number; // steps per day
  height: number; // cm (for distance calculation)
  createdAt: number;
  updatedAt: number;
}

/**
 * Weekly Statistics
 */
export interface WeeklyStats {
  week: string; // "2026-W13" format
  days: StepRecord[];
  totalSteps: number;
  avgStepsPerDay: number;
  goalsAchieved: number;
  bestDay: number;
}

/**
 * Create a new step record
 */
export const createStepRecord = (
  userId: string,
  date: string,
  stepCount: number,
  goalSteps: number = 10000
): Partial<StepRecord> => {
  const now = Date.now();
  return {
    userId,
    date,
    stepCount,
    goalSteps,
    calories: calculateCalories(stepCount),
    distance: calculateDistance(stepCount),
    createdAt: now,
    updatedAt: now,
  };
};

/**
 * Estimate calories burned from steps (simple calculation)
 * Assumes 0.04 calories per step (average adult)
 */
const calculateCalories = (steps: number): number => {
  return Math.round(steps * 0.04);
};

/**
 * Estimate distance walked from steps
 * Assumes average stride of 0.762 meters
 */
const calculateDistance = (steps: number): number => {
  const distance = (steps * 0.762) / 1000; // convert to km
  return Math.round(distance * 100) / 100;
};
