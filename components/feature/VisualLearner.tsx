
import React, { useState } from 'react';
import { generateImageForWord } from '../../services/geminiService';
import { useSpeech } from '../../hooks/useSpeech';

const VisualLearner: React.FC = () => {
  const [word, setWord] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { speak } = useSpeech(() => {});

  const handleGenerateImage = async () => {
    if (!word.trim()) {
      setError('Kindly enter a word first.');
      return;
    }
    setIsLoading(true);
    setImageUrl('');
    setError('');
    try {
      const url = await generateImageForWord(word);
      setImageUrl(url);
      speak(`This is a ${word}. It looks very nice, doesn't it?`);
    } catch (e) {
      setError('I am very sorry, but I could not create an image for that word. Kindly try a different one.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold text-center mb-2 text-gray-900 dark:text-white">Visual Vocabulary Helper</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-8">Please type a word, and I will show you a beautiful picture of it!</p>
      
      <div className="flex items-center space-x-3 mb-6">
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleGenerateImage()}
          placeholder="e.g., peacock, mango, umbrella"
          className="flex-1 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          disabled={isLoading}
        />
        <button 
          onClick={handleGenerateImage}
          disabled={isLoading || !word.trim()}
          className="p-4 px-8 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-all shadow-md active:scale-95"
        >
          {isLoading ? 'Creating...' : 'Visualize'}
        </button>
      </div>

      {error && <p className="text-red-500 text-center mb-6 font-medium italic">{error}</p>}
      
      <div className="w-full aspect-square bg-gray-50 dark:bg-gray-700 rounded-2xl flex items-center justify-center mt-4 border-2 border-dashed border-gray-200 dark:border-gray-600 overflow-hidden shadow-inner">
        {isLoading ? (
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
             <p className="mt-4 text-gray-600 dark:text-gray-300 font-medium">Actually, I am creating it just for you...</p>
          </div>
        ) : imageUrl ? (
          <div className="relative w-full h-full group">
            <img src={imageUrl} alt={word} className="w-full h-full object-cover rounded-2xl animate-fade-in" />
            <div className="absolute inset-x-0 bottom-0 bg-black/40 p-4 text-white text-center backdrop-blur-sm">
                <p className="text-2xl font-bold capitalize">{word}</p>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-400 p-10">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-20 w-20 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <p className="text-lg font-medium">Your lovely picture will appear here!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisualLearner;
