
import { UserProgress } from '../types';

interface UserStatsProps {
  userStats: UserProgress;
}

export default function UserStats({ userStats }: UserStatsProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Bronze': return 'from-amber-600 to-amber-700';
      case 'Silver': return 'from-gray-400 to-gray-600';
      case 'Gold': return 'from-yellow-400 to-yellow-600';
      case 'Platinum': return 'from-purple-400 to-purple-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <div className="px-4 py-6">
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{userStats.dailyStreak}</div>
            <div className="text-sm text-gray-500">Day Streak</div>
            <div className="flex justify-center mt-1">
              <i className="ri-fire-line text-orange-500"></i>
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{userStats.completedTasks}</div>
            <div className="text-sm text-gray-500">Tasks Done</div>
            <div className="flex justify-center mt-1">
              <i className="ri-check-line text-green-500"></i>
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${getLevelColor(userStats.level)} flex items-center justify-center`}>
                <i className="ri-vip-crown-line text-white text-sm"></i>
              </div>
              <div>
                <div className="font-semibold text-gray-900">{userStats.level} Level</div>
                <div className="text-xs text-gray-500">{userStats.referrals} referrals</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-purple-600">{userStats.totalTokens}</div>
              <div className="text-xs text-gray-500">Total OBV</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
