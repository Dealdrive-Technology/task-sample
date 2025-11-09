
import { useState, useEffect } from 'react';

export default function DailyClaimCard() {
  const [timeLeft, setTimeLeft] = useState('');
  const [canClaim, setCanClaim] = useState(true);
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      
      const diff = tomorrow.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleClaim = () => {
    setClaimed(true);
    setCanClaim(false);
    // Simulate API call
    setTimeout(() => {
      alert('Daily reward claimed: 25 OBV tokens!');
    }, 500);
  };

  return (
    <div className="mx-4 mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-4 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <i className="ri-gift-line text-2xl"></i>
          </div>
          <div>
            <h3 className="font-bold text-lg">Daily Claim</h3>
            <p className="text-yellow-100 text-sm">Get your daily tokens</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">25 OBV</div>
          <div className="text-yellow-100 text-xs">Daily Reward</div>
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm">
          <span className="text-yellow-100">Next claim in: </span>
          <span className="font-mono font-bold">{timeLeft}</span>
        </div>
        <button
          onClick={handleClaim}
          disabled={!canClaim || claimed}
          className={`px-6 py-2 rounded-lg font-semibold transition-all ${
            canClaim && !claimed
              ? 'bg-white text-orange-500 hover:bg-yellow-50'
              : 'bg-white/30 text-white/70 cursor-not-allowed'
          }`}
        >
          {claimed ? 'Claimed!' : canClaim ? 'Claim Now' : 'Claimed Today'}
        </button>
      </div>
    </div>
  );
}
