
import { useState } from 'react';
import { Task } from '../types';

interface TaskModalProps {
  task: Task;
  onClose: () => void;
  onComplete: (taskId: string) => void;
}

export default function TaskModal({ task, onClose, onComplete }: TaskModalProps) {
  const [activeRequirement, setActiveRequirement] = useState<number | null>(null);
  const [prediction, setPrediction] = useState('');
  const [socialPost, setSocialPost] = useState('');

  const handleRequirementAction = (index: number, type: string) => {
    if (type === 'prediction') {
      setActiveRequirement(index);
    } else if (type === 'social') {
      window.open('https://twitter.com/intent/tweet?text=Excited about @Obvion airdrop! 🚀', '_blank');
    } else if (type === 'referral') {
      navigator.clipboard.writeText('https://obvion.app/ref/user123');
      alert('Referral link copied to clipboard!');
    } else {
      // Simulate other actions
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

  const completedRequirements = task.requirements.filter(req => req.current >= req.target).length;
  const canComplete = completedRequirements === task.requirements.length;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">{task.title}</h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <i className="ri-close-line text-gray-600"></i>
            </button>
          </div>
          <p className="text-gray-600 mt-2">{task.description}</p>
          
          <div className="flex items-center justify-between mt-4">
            <div className="text-2xl font-bold text-purple-600">{task.reward}</div>
            <div className="text-sm text-gray-500">
              <i className="ri-time-line mr-1"></i>
              {task.timeLimit}
            </div>
          </div>
        </div>

        {/* Requirements */}
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Requirements</h3>
          <div className="space-y-4">
            {task.requirements.map((req, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{req.description}</span>
                  <span className={`text-sm font-medium ${
                    req.current >= req.target ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {req.current}/{req.target}
                  </span>
                </div>
                
                {req.type === 'prediction' && activeRequirement === index && (
                  <div className="mt-3 space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Predict BTC price in 1 minute (USD)
                      </label>
                      <input
                        type="number"
                        value={prediction}
                        onChange={(e) => setPrediction(e.target.value)}
                        placeholder="e.g., 45000"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={handlePredictionSubmit}
                        className="flex-1 bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700"
                      >
                        Submit Prediction
                      </button>
                      <button
                        onClick={() => setActiveRequirement(null)}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                
                {req.current < req.target && activeRequirement !== index && (
                  <button
                    onClick={() => handleRequirementAction(index, req.type)}
                    className="w-full mt-2 bg-purple-100 text-purple-700 py-2 rounded-lg font-medium hover:bg-purple-200 transition-colors"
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
                  <div className="flex items-center mt-2 text-green-600">
                    <i className="ri-check-line mr-2"></i>
                    <span className="text-sm font-medium">Completed</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100">
          {canComplete && !task.completed ? (
            <button
              onClick={() => {
                onComplete(task.id);
                onClose();
              }}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Claim Reward: {task.reward}
            </button>
          ) : task.completed ? (
            <div className="text-center py-3 text-green-600 font-semibold">
              <i className="ri-check-line mr-2"></i>
              Task Completed!
            </div>
          ) : (
            <div className="text-center py-3 text-gray-500">
              Complete all requirements to claim reward
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
