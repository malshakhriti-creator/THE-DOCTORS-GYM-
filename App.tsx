import React, { useState } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Import all screens
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import NutritionScreen from './screens/NutritionScreen';
import ActivityScreen from './screens/ActivityScreen';
import WorkoutsScreen from './screens/WorkoutsScreen';
import WorkoutProgramScreen from './screens/WorkoutProgramScreen';
import ExerciseDetailsScreen from './screens/ExerciseDetailsScreen';
import WorkoutSessionScreen from './screens/WorkoutSessionScreen';
import ProfileScreen from './screens/ProfileScreen';
import HealthProfileScreen from './screens/HealthProfileScreen';
import MedicalRecordsScreen from './screens/MedicalRecordsScreen';
import ClinicVisitScreen from './screens/ClinicVisitScreen';
import RewardsScreen from './screens/RewardsScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import BottomNav from './components/BottomNav';

const queryClient = new QueryClient();

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Show login screen first
  const [currentScreen, setCurrentScreen] = useState('home');
  const [activeTab, setActiveTab] = useState('home');
  const [screenData, setScreenData] = useState<any>(null);
  const [navigationStack, setNavigationStack] = useState<string[]>([]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('home');
    setActiveTab('home');
  };

  const handleNavigate = (screen: string, data?: any) => {
    // Add current screen to navigation stack for back navigation
    if (currentScreen !== screen) {
      setNavigationStack(prev => [...prev, currentScreen]);
    }
    
    setCurrentScreen(screen);
    setScreenData(data);
    
    // Update active tab for main screens
    const mainScreens = ['home', 'nutrition', 'activity', 'workouts', 'profile'];
    if (mainScreens.includes(screen)) {
      setActiveTab(screen);
    }
  };

  const handleBack = () => {
    if (navigationStack.length > 0) {
      const previousScreen = navigationStack[navigationStack.length - 1];
      setNavigationStack(prev => prev.slice(0, -1));
      setCurrentScreen(previousScreen);
      setScreenData(null);
      
      // Update active tab for main screens
      const mainScreens = ['home', 'nutrition', 'activity', 'workouts', 'profile'];
      if (mainScreens.includes(previousScreen)) {
        setActiveTab(previousScreen);
      }
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentScreen(tab);
    setScreenData(null);
    // Clear navigation stack when using bottom nav
    setNavigationStack([]);
  };

  const renderScreen = () => {
    if (!isLoggedIn) {
      return <LoginScreen onLogin={handleLogin} />;
    }

    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'nutrition':
        return <NutritionScreen onNavigate={handleNavigate} />;
      case 'activity':
        return <ActivityScreen onNavigate={handleNavigate} />;
      case 'workouts':
        return <WorkoutsScreen onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfileScreen onNavigate={handleNavigate} />;
      case 'workout-program':
        return (
          <WorkoutProgramScreen 
            program={screenData} 
            onNavigate={handleNavigate} 
            onBack={handleBack}
          />
        );
      case 'exercise-details':
        return (
          <ExerciseDetailsScreen 
            exercise={screenData} 
            onNavigate={handleNavigate} 
            onBack={handleBack}
          />
        );
      case 'workout-session':
        return (
          <WorkoutSessionScreen 
            data={screenData} 
            onNavigate={handleNavigate} 
            onBack={handleBack}
          />
        );
      case 'health-profile':
        return <HealthProfileScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'medical-records':
        return <MedicalRecordsScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'clinic-visit':
        return <ClinicVisitScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'rewards':
        return <RewardsScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'notifications':
        return <NotificationsScreen onNavigate={handleNavigate} onBack={handleBack} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <div className="min-h-screen bg-background">
          {renderScreen()}
          {isLoggedIn && (
            <BottomNav 
              activeTab={activeTab} 
              onTabChange={handleTabChange} 
            />
          )}
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;