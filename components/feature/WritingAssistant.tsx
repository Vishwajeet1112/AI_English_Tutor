
import React, { useState } from 'react';
import { getWritingFeedback } from '../../services/geminiService';

const WritingAssistant: React.FC = () => {
    const [text, setText] = useState('');
    const [feedback, setFeedback] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGetFeedback = async () => {
        if (!text.trim()) return;
        setIsLoading(true);
        setFeedback('');
        try {
            const result = await getWritingFeedback(text);
            setFeedback(result);
        } catch (error) {
            setFeedback('An error occurred while getting feedback. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full max-w-6xl mx-auto gap-6">
            <div className="text-center">
                 <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Writing Assistant</h2>
                 <p className="text-gray-600 dark:text-gray-400">Write a paragraph or essay and get instant AI feedback.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                {/* Writing Area */}
                <div className="flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
                    <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Your Text</h3>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Start writing here... For example, write a short essay about the importance of technology in modern education."
                        className="flex-1 w-full p-3 bg-gray-50 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleGetFeedback}
                        disabled={isLoading || !text.trim()}
                        className="mt-4 w-full p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
                    >
                        {isLoading ? 'Analyzing...' : 'Get Feedback'}
                    </button>
                </div>

                {/* Feedback Area */}
                <div className="flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
                    <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">AI Feedback</h3>
                    <div className="flex-1 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg overflow-y-auto">
                        {isLoading ? (
                             <div className="flex items-center justify-center h-full">
                                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                             </div>
                        ) : feedback ? (
                            <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                                {feedback}
                            </div>
                        ) : (
                            <p className="text-gray-500 dark:text-gray-400">Your feedback will appear here.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WritingAssistant;
