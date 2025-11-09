
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onComplete: (taskId: string) => void;
}

export default function TaskCard({ task, onComplete }: TaskCardProps) {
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

  const completedRequirements = task.requirements.filter(req => req.current >= req.target).length;
  const totalRequirements = task.requirements.length;
  const progress = (completedRequirements / totalRequirements) * 100;

  const handleStartTask = () => {
    if (window.REACT_APP_NAVIGATE) {
      window.REACT_APP_NAVIGATE(`/${task.id}`);
    }
  };

  return (
    <div 
      className={`bg-white rounded-xl p-4 shadow-sm border-2 transition-all ${
        task.completed 
          ? 'border-green-200 bg-green-50' 
          : 'border-gray-100 hover:border-purple-200'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            task.completed ? 'bg-green-500' : 'bg-purple-500'
          }`}>
            <i className={`${getTypeIcon(task.type)} text-white text-lg`}></i>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 text-sm leading-tight">{task.title}</h3>
            <p className="text-gray-500 text-xs mt-1">{task.description}</p>
          </div>
        </div>
        {task.completed && (
          <i className="ri-check-line text-green-500 text-xl"></i>
        )}
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(task.difficulty)}`}>
            {task.difficulty}
          </span>
          <span className="text-xs text-gray-500">
            <i className="ri-time-line mr-1"></i>
            {task.timeLimit}
          </span>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-purple-600">{task.reward}</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progress</span>
          <span>{completedRequirements}/{totalRequirements} completed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all ${
              task.completed ? 'bg-green-500' : 'bg-purple-500'
            }`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Requirements List */}
      <div className="mb-4">
        <h4 className="text-xs font-medium text-gray-700 mb-2">Activities:</h4>
        <div className="space-y-2">
          {task.requirements.map((req, index) => (
            <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
              <div className="flex items-center space-x-2">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  req.current >= req.target ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {req.current >= req.target && (
                    <i className="ri-check-line text-white text-xs"></i>
                  )}
                </div>
                <span className="text-xs text-gray-700">{req.description}</span>
              </div>
              <span className={`text-xs font-medium ${
                req.current >= req.target ? 'text-green-600' : 'text-gray-400'
              }`}>
                {req.current}/{req.target}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={handleStartTask}
        className={`w-full py-2 rounded-lg font-medium text-sm transition-colors ${
          task.completed
            ? 'bg-green-100 text-green-700 cursor-default'
            : 'bg-purple-600 text-white hover:bg-purple-700'
        }`}
        disabled={task.completed}
      >
        {task.completed ? 'Completed' : 'Start Task'}
      </button>
    </div>
  );
}
