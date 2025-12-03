import React from 'react';
import { Home, Utensils, Activity, Dumbbell, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home, labelAr: 'الرئيسية' },
    { id: 'nutrition', label: 'Nutrition', icon: Utensils, labelAr: 'التغذية' },
    { id: 'activity', label: 'Activity', icon: Activity, labelAr: 'النشاط' },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell, labelAr: 'التمارين' },
    { id: 'profile', label: 'Profile', icon: User, labelAr: 'الملف' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-nav z-50">
      <div className="flex justify-around items-center py-3 px-4 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center py-3 px-4 rounded-2xl smooth-transition ${
                isActive 
                  ? 'text-primary bg-primary/10 shadow-sm scale-105' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-primary' : ''}`} />
              <span className="text-xs font-medium">{tab.label}</span>
              <span className="text-xs text-muted-foreground">{tab.labelAr}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;