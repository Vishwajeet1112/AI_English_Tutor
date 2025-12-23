
import React, { useState, useCallback } from 'react';
import { checkPronunciation } from '../../services/geminiService';
import { useSpeech } from '../../hooks/useSpeech';

const PronunciationChecker: React.FC = () => {
  const [transcript, setTranscript] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalysis = useCallback(async (text: string) => {
    if (!text) return;
    setTranscript(text);
    setIsLoading(true);
    setFeedback('');
    try {
      const analysisResult = await checkPronunciation(text);
      setFeedback(analysisResult);
      speak(analysisResult);
    } catch (error) {
      setFeedback('I am very sorry, but there was a small error in analyzing your speech. Kindly try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const { isListening, isSupported, startListening, speak } = useSpeech(handleAnalysis);

  const handleRecordButtonClick = () => {
    setTranscript('');
    setFeedback('');
    startListening();
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold text-center mb-3 text-gray-900 dark:text-white">Pronunciation Checker</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-8">Kindly say a word or phrase, and I will help you with the pronunciation.</p>
      
      <div className="flex flex-col items-center mb-8">
        <button
          onClick={handleRecordButtonClick}
          disabled={!isSupported || isListening || isLoading}
          className={`flex items-center justify-center w-28 h-28 rounded-full text-white transition-all duration-300 shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300
            ${isListening ? 'bg-red-500 animate-pulse scale-110 shadow-red-200' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'}
            ${isLoading ? 'bg-gray-400 cursor-wait' : ''}
            disabled:bg-gray-300 disabled:cursor-not-allowed`}
          title={isListening ? "I am listening kindly..." : "Click to speak to me"}
        >
          {isListening ? (
            <div className="flex flex-col items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                <span className="text-xs font-bold uppercase">Listening</span>
            </div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
          )}
        </button>
        {isListening && <p className="mt-4 text-sm text-red-500 font-medium italic">Please speak now, I am paying attention!</p>}
      </div>

      {!isSupported && <p className="text-center text-red-500 p-4 border border-red-200 rounded-lg">Actually, speech recognition is not supported in this browser. Kindly try using Chrome.</p>}

      {(transcript || isLoading || feedback) && (
        <div className="mt-8 p-6 bg-blue-50 dark:bg-gray-700 rounded-xl border border-blue-100 dark:border-gray-600">
          {transcript && (
            <div className="mb-6">
              <h3 className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">I heard you say:</h3>
              <p className="text-xl italic font-medium text-gray-900 dark:text-white">"{transcript}"</p>
            </div>
          )}

          {isLoading && (
            <div className="py-4">
              <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Analyzing your speech...</h3>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                <div className="bg-blue-600 h-3 rounded-full animate-[progress_2s_ease-in-out_infinite]" style={{width: '60%'}}></div>
              </div>
            </div>
          )}

          {feedback && !isLoading && (
            <div className="animate-fade-in">
              <h3 className="text-sm font-bold text-green-600 dark:text-green-400 uppercase tracking-wider mb-2">My Feedback for you:</h3>
              <div className="prose prose-blue dark:prose-invert max-w-none whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
                {feedback}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PronunciationChecker;
