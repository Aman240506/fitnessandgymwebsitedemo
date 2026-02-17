
export interface FitnessPlan {
  planName: string;
  duration: string;
  monthlyPricing: number;
  workoutSplit: string[];
  dietaryFocus: string;
  usp: string;
  summary: string;
}

export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  plan?: FitnessPlan;
};

export interface UserInfo {
  name: string;
  age: string;
  weight: string;
  height: string;
  goal: string;
}
