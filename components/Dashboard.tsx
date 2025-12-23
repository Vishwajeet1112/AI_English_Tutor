
import React, { useState, useMemo } from 'react';
import { UserLevel, Feature } from '../types';
import Chatbot from './feature/Chatbot';
import PronunciationChecker from './feature/PronunciationChecker';
import VisualLearner from './feature/VisualLearner';
import WritingAssistant from './feature/WritingAssistant';
import RolePlaySimulator from './feature/RolePlaySimulator';

interface DashboardProps {
  userLevel: UserLevel;
  onBack: () => void;
}

const featureComponents: Record<Feature, React.FC<any>> = {
  [Feature.Chat]: Chatbot,
  [Feature.Pronunciation]: PronunciationChecker,
  [Feature.Vocabulary]: VisualLearner,
  [Feature.Writing]: WritingAssistant,
  [Feature.Simulation]: RolePlaySimulator,
};

const Dashboard: React.FC<DashboardProps> = ({ userLevel, onBack }) => {
  
  const availableFeatures = useMemo(() => {
    const all = [Feature.Chat, Feature.Pronunciation];
    if (userLevel === UserLevel.Beginner) return [...all, Feature.Vocabulary];
    if (userLevel === UserLevel.Advanced) return [...all, Feature.Writing];
    if (userLevel === UserLevel.Professional) return [...all, Feature.Writing, Feature.Simulation];
    return all;
  }, [userLevel]);

  const [activeFeature, setActiveFeature] = useState<Feature>(availableFeatures[0]);

  const ActiveComponent = featureComponents[activeFeature];

  const NavIcon = ({ feature }: { feature: Feature }) => {
    switch (feature) {
      case Feature.Chat: return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
      case Feature.Pronunciation: return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>;
      case Feature.Vocabulary: return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.494h18" /></svg>;
      case Feature.Writing: return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>;
      case Feature.Simulation: return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
      default: return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-xl flex flex-col p-5 border-r border-gray-100 dark:border-gray-700">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">AI Tutor</h2>
          <p className="text-xs text-gray-400 mt-1 italic">Learning with Smile</p>
        </div>
        <div className="mb-6 flex justify-center">
            <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white bg-blue-500 rounded-full shadow-sm">{userLevel} Level</span>
        </div>
        <nav className="flex-grow">
          <ul className="space-y-2">
            {availableFeatures.map((feature) => (
              <li key={feature}>
                <button
                  onClick={() => setActiveFeature(feature)}
                  className={`flex items-center w-full p-4 rounded-xl transition-all duration-200 ${
                    activeFeature === feature
                      ? 'bg-blue-600 text-white shadow-md transform scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <NavIcon feature={feature} />
                  <span className="ml-4 font-medium">{feature}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto border-t border-gray-100 dark:border-gray-700 pt-4">
            <button 
              onClick={onBack} 
              className="w-full flex items-center p-3 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-xl transition-all"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                <span className="ml-3 font-medium text-sm">Change Level Setting</span>
            </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <div className="flex-1 p-6 md:p-10 overflow-y-auto">
          <ActiveComponent userLevel={userLevel} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
