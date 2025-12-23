
import React from 'react';
import { UserLevel } from '../types';
import { LEVEL_DESCRIPTIONS } from '../constants';

interface UserLevelSelectorProps {
  onSelectLevel: (level: UserLevel) => void;
}

const UserLevelSelector: React.FC<UserLevelSelectorProps> = ({ onSelectLevel }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
          Namaste! Welcome to AI English Tutor
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          I am very happy to help you on your learning journey. Kindly select your level below so we can begin.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {(Object.keys(LEVEL_DESCRIPTIONS) as UserLevel[]).map((level) => (
          <div
            key={level}
            className="group bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-10 text-center cursor-pointer transform hover:-translate-y-2 transition-all duration-300 border-2 border-transparent hover:border-blue-500"
            onClick={() => onSelectLevel(level)}
          >
            <div className="flex justify-center items-center mb-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                {LEVEL_DESCRIPTIONS[level].icon}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{level} Level</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {LEVEL_DESCRIPTIONS[level].description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserLevelSelector;
