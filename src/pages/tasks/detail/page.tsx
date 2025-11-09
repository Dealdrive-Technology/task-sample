
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Task } from '../types';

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

export default function TaskDetailPage() {
  const { taskId } = useParams<{ taskId: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [activeRequirement, setActiveRequirement] = useState<number | null>(null);
  const [prediction, setPrediction] = useState('');

  useEffect(() => {
    const foundTask = mockTasks.find(t => t.id === taskId);
    if (foundTask) {
      setTask(foundTask);
    }
  }, [taskId]);

  const handleBack = () => {
    if (window.REACT_APP_NAVIGATE) {
      window.REACT_APP_NAVIGATE('/');
    }
  };

  const handleRequirementAction = (index: number, type: string) => {
    if (type === 'prediction') {
      setActiveRequirement(index);
    } else if (type === 'social') {
      window.open('https://twitter.com/intent/tweet?text=Excited about @Obvion airdrop! 🚀', '_blank');
    } else if (type === 'referral') {
      navigator.clipboard.writeText('https://obvion.app/ref/user123');
      alert('Referral link copied to clipboard!');
    } else {
      alert(`${type} action completed!`);
    }
  };

  const handlePredictionSubmit = () => {
    if (prediction) {
      alert(`Prediction submitted: $${prediction}`);
      setActiveRequirement(null);
      setPrediction('');
    }
  };

  const handleCompleteTask = () => {
    alert(`Task completed! You earned ${task?.reward}`);
    handleBack();
  };

  if (!task) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Task not found</h2>
          <button 
            onClick={handleBack}
            className="text-purple-600 hover:text-purple-700"
          >
            Go back to tasks
          </button>
        </div>
      </div>
    );
  }

  const completedRequirements = task.requirements.filter(req => req.current >= req.target).length;
  const canComplete = completedRequirements === task.requirements.length;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'combo': return 'ri-star-line';
      case 'social': return 'ri-share-line';
      case 'trading': return 'ri-line-chart-line';
      case 'community': return 'ri-group-line';
      case 'content': return 'ri-article-line';
      case 'quiz': return 'ri-question-line';
      default: return 'ri-task-line';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 pt-12">
        <div className="flex items-center mb-4">
          <button 
            onClick={handleBack}
            className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-3"
          >
            <i className="ri-arrow-left-line text-white"></i>
          </button>
          <h1 className="text-xl font-bold">Task Details</h1>
        </div>
      </div>

      {/* Task Info */}
      <div className="p-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-start space-x-4 mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              task.completed ? 'bg-green-500' : 'bg-purple-500'
            }`}>
              <i className={`${getTypeIcon(task.type)} text-white text-xl`}></i>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{task.title}</h2>
              <p className="text-gray-600 mb-4">{task.description}</p>
              
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-bold text-purple-600">{task.reward}</div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(task.difficulty)}`}>
                  {task.difficulty}
                </span>
                <span className="text-sm text-gray-500">
                  <i className="ri-time-line mr-1"></i>
                  {task.timeLimit}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activities */}
      <div className="px-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Activities to Complete</h3>
          <div className="space-y-4">
            {task.requirements.map((req, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      req.current >= req.target ? 'bg-green-500' : 'bg-gray-300'
                    }`}>
                      {req.current >= req.target && (
                        <i className="ri-check-line text-white text-sm"></i>
                      )}
                    </div>
                    <span className="font-medium text-gray-900">{req.description}</span>
                  </div>
                  <span className={`text-sm font-medium ${
                    req.current >= req.target ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {req.current}/{req.target}
                  </span>
                </div>
                
                {req.type === 'prediction' && activeRequirement === index && (
                  <div className="mt-4 space-y-3 bg-gray-50 rounded-lg p-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Predict BTC price in 1 minute (USD)
                      </label>
                      <input
                        type="number"
                        value={prediction}
                        onChange={(e) => setPrediction(e.target.value)}
                        placeholder="e.g., 45000"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
                      />
                    </div>
                    <div className="flex space-x-3">
                      <button
                        onClick={handlePredictionSubmit}
                        className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700"
                      >
                        Submit Prediction
                      </button>
                      <button
                        onClick={() => setActiveRequirement(null)}
                        className="px-6 py-3 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                
                {req.current < req.target && activeRequirement !== index && (
                  <button
                    onClick={() => handleRequirementAction(index, req.type)}
                    className="w-full mt-3 bg-purple-100 text-purple-700 py-3 rounded-lg font-medium hover:bg-purple-200 transition-colors"
                  >
                    {req.type === 'referral' && 'Copy Referral Link'}
                    {req.type === 'social' && 'Post on X'}
                    {req.type === 'prediction' && 'Make Prediction'}
                    {req.type === 'like' && 'Like Post'}
                    {req.type === 'retweet' && 'Retweet'}
                    {req.type === 'comment' && 'Comment'}
                    {req.type === 'trades' && 'Start Trading'}
                    {req.type === 'hold' && 'Hold Position'}
                    {req.type === 'discord' && 'Invite to Discord'}
                    {req.type === 'telegram' && 'Invite to Telegram'}
                    {req.type === 'video' && 'Create Video'}
                    {req.type === 'article' && 'Write Article'}
                    {req.type === 'shares' && 'Share Content'}
                    {req.type === 'quiz' && 'Take Quiz'}
                  </button>
                )}
                
                {req.current >= req.target && (
                  <div className="flex items-center mt-3 text-green-600 bg-green-50 rounded-lg p-3">
                    <i className="ri-check-line mr-2"></i>
                    <span className="font-medium">Completed</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Complete Task Button */}
      <div className="p-6">
        {canComplete && !task.completed ? (
          <button
            onClick={handleCompleteTask}
            className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors"
          >
            Claim Reward: {task.reward}
          </button>
        ) : task.completed ? (
          <div className="text-center py-4 text-green-600 font-bold text-lg bg-green-50 rounded-xl">
            <i className="ri-check-line mr-2"></i>
            Task Completed!
          </div>
        ) : (
          <div className="text-center py-4 text-gray-500 bg-gray-50 rounded-xl">
            Complete all activities to claim reward
          </div>
        )}
      </div>
    </div>
  );
}
