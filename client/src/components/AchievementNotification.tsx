import { useEffect, useState } from "react";
import { useWordGame } from "../lib/stores/useWordGame";

interface AchievementNotificationProps {
  achievement: {
    id: string;
    name: string;
    description: string;
    icon: string;
  };
  onClose: () => void;
}

function AchievementNotificationItem({ achievement, onClose }: AchievementNotificationProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000); // Auto-hide after 4 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-20 right-4 z-50 animate-in slide-in-from-right duration-500">
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 px-6 py-4 rounded-lg shadow-xl border-2 border-yellow-300 max-w-sm">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{achievement.icon}</div>
          <div className="flex-1">
            <div className="font-bold text-lg">Achievement Unlocked!</div>
            <div className="font-semibold">{achievement.name}</div>
            <div className="text-sm opacity-90">{achievement.description}</div>
          </div>
          <button
            onClick={onClose}
            className="text-yellow-800 hover:text-yellow-900 font-bold text-xl leading-none"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}

export function AchievementNotificationSystem() {
  const { achievements } = useWordGame();
  const [notifications, setNotifications] = useState<Array<{ id: string; name: string; description: string; icon: string; }>>([]);

  // Watch for newly unlocked achievements
  useEffect(() => {
    const newlyUnlocked = achievements.filter(a => 
      a.unlocked && 
      a.unlockedAt && 
      Date.now() - a.unlockedAt.getTime() < 2000 // Within last 2 seconds
    );

    newlyUnlocked.forEach(achievement => {
      setNotifications(prev => {
        // Don't show duplicate notifications
        if (prev.some(n => n.id === achievement.id)) return prev;
        
        return [...prev, {
          id: achievement.id,
          name: achievement.name,
          description: achievement.description,
          icon: achievement.icon
        }];
      });
    });
  }, [achievements]);

  const handleClose = (achievementId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== achievementId));
  };

  return (
    <>
      {notifications.map((notification, index) => (
        <div key={notification.id} style={{ top: `${5 + index * 10}rem` }}>
          <AchievementNotificationItem
            achievement={notification}
            onClose={() => handleClose(notification.id)}
          />
        </div>
      ))}
    </>
  );
}