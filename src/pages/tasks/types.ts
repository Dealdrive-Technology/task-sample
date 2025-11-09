
export interface TaskRequirement {
  type: string;
  target: number;
  current: number;
  description: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: string;
  type: 'combo' | 'social' | 'trading' | 'community' | 'content' | 'quiz';
  requirements: TaskRequirement[];
  timeLimit: string;
  difficulty: 'easy' | 'medium' | 'hard';
  completed: boolean;
}

export interface UserProgress {
  totalTokens: number;
  dailyStreak: number;
  completedTasks: number;
  referrals: number;
  level: string;
}
