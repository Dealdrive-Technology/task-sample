
import { useState, useEffect } from 'react';
import TaskCard from './components/TaskCard';
import DailyClaimCard from './components/DailyClaimCard';
import UserStats from './components/UserStats';
import { Task, UserProgress } from './types';

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Refer 3 users, mention Obvion on X and predict price',
    description: 'Complete all activities: Refer 3 new users, post about Obvion on X (Twitter), and predict BTC price in 1 minute',
    reward: '10 USDT',
    type: 'combo',
    requirements: [
      { type: 'referral', target: 3, current: 0, description: 'Refer 3 users' },
      { type: 'social', target: 1, current: 0, description: 'Mention @Obvion on X' },
      { type: 'prediction', target: 1, current: 0, description: 'Predict BTC price in 1 minute' }
    ],
    timeLimit: '24 hours',
    difficulty: 'hard',
    completed: false
  },
  {
    id: '2',
    title: 'Daily Social Engagement',
    description: 'Like, retweet and comment on our latest post',
    reward: '50 OBV',
    type: 'social',
    requirements: [
      { type: 'like', target: 1, current: 0, description: 'Like our post' },
      { type: 'retweet', target: 1, current: 0, description: 'Retweet our post' },
      { type: 'comment', target: 1, current: 0, description: 'Comment on our post' }
    ],
    timeLimit: '24 hours',
    difficulty: 'easy',
    completed: false
  },
  {
    id: '3',
    title: 'Trading Challenge',
    description: 'Make 5 successful trades and hold for 2 hours',
    reward: '200 OBV',
    type: 'trading',
    requirements: [
      { type: 'trades', target: 5, current: 0, description: 'Complete 5 trades' },
      { type: 'hold', target: 2, current: 0, description: 'Hold positions for 2 hours' }
    ],
    timeLimit: '48 hours',
    difficulty: 'medium',
    completed: false
  },
  {
    id: '4',
    title: 'Community Builder',
    description: 'Invite friends to Discord and Telegram channels',
    reward: '150 OBV',
    type: 'community',
    requirements: [
      { type: 'discord', target: 5, current: 0, description: 'Invite 5 users to Discord' },
      { type: 'telegram', target: 3, current: 0, description: 'Invite 3 users to Telegram' }
    ],
    timeLimit: '72 hours',
    difficulty: 'medium',
    completed: false
  },
  {
    id: '5',
    title: 'Content Creator',
    description: 'Create and share content about Obvion',
    reward: '300 OBV',
    type: 'content',
    requirements: [
      { type: 'video', target: 1, current: 0, description: 'Create a video about Obvion' },
      { type: 'article', target: 1, current: 0, description: 'Write an article about Obvion' },
      { type: 'shares', target: 10, current: 0, description: 'Get 10 shares on your content' }
    ],
    timeLimit: '7 days',
    difficulty: 'hard',
    completed: false
  },
  {
    id: '6',
    title: 'Quiz Master',
    description: 'Complete crypto knowledge quiz with 80% score',
    reward: '75 OBV',
    type: 'quiz',
    requirements: [
      { type: 'quiz', target: 80, current: 0, description: 'Score 80% or higher' }
    ],
    timeLimit: '24 hours',
    difficulty: 'easy',
    completed: false
  }
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [userStats, setUserStats] = useState<UserProgress>({
    totalTokens: 1250,
    dailyStreak: 7,
    completedTasks: 12,
    referrals: 3,
    level: 'Silver'
  });
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filteredTasks = tasks.filter(task => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'completed') return task.completed;
    if (selectedFilter === 'pending') return !task.completed;
    return task.difficulty === selectedFilter;
  });

  const handleTaskComplete = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, completed: true } : task
    ));
    setUserStats(prev => ({
      ...prev,
      completedTasks: prev.completedTasks + 1
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 pt-12">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Obvion Tasks</h1>
          <div className="flex items-center space-x-2">
            <i className="ri-coin-line text-yellow-300"></i>
            <span className="font-semibold">{userStats.totalTokens} OBV</span>
          </div>
        </div>
        <p className="text-purple-100">Complete tasks to earn tokens before launch!</p>
      </div>

      {/* User Stats */}
      <UserStats userStats={userStats} />

      {/* Daily Claim */}
      <DailyClaimCard />

      {/* Filter Tabs */}
      <div className="px-4 mb-6">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {['all', 'pending', 'completed', 'easy', 'medium', 'hard'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedFilter === filter
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <div className="px-4 space-y-4">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={handleTaskComplete}
          />
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="grid grid-cols-4 h-16">
          <button className="flex flex-col items-center justify-center space-y-1">
            <i className="ri-task-line text-purple-600 text-lg"></i>
            <span className="text-xs text-purple-600 font-medium">Tasks</span>
          </button>
        </div>
      </div>
    </div>
  );
}
