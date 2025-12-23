
import React, { useState } from 'react';
import { UserLevel } from './types';
import UserLevelSelector from './components/UserLevelSelector';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [userLevel, setUserLevel] = useState<UserLevel | null>(null);

  const handleLevelSelect = (level: UserLevel) => {
    setUserLevel(level);
  };

  const handleBack = () => {
    setUserLevel(null);
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200">
      {userLevel ? (
        <Dashboard userLevel={userLevel} onBack={handleBack} />
      ) : (
        <UserLevelSelector onSelectLevel={handleLevelSelect} />
      )}
    </div>
  );
};

export default App;
