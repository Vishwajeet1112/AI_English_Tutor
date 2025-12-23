
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { UserLevel, ChatMessage } from '../../types';
import { createRolePlaySession, sendMessageToChat } from '../../services/geminiService';
import { useSpeech } from '../../hooks/useSpeech';
import type { Chat } from '@google/genai';

const SCENARIOS = [
    "Kindly prepare for a Job Interview as a Software Engineer.",
    "Negotiating a contract with a new business partner.",
    "Presenting a project update to your manager.",
    "Politely handling a customer complaint."
];

const RolePlaySimulator: React.FC = () => {
    const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatSessionRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const handleTranscript = useCallback((transcript: string) => {
        setInput(transcript);
        handleSend(transcript);
    }, []);

    const { isListening, isSupported, startListening, speak } = useSpeech(handleTranscript);
    
    useEffect(() => {
        if(selectedScenario && chatSessionRef.current) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, selectedScenario]);

    const startSimulation = async (scenario: string) => {
        setSelectedScenario(scenario);
        setIsLoading(true);
        setMessages([]);
        try {
            const chat = createRolePlaySession(scenario);
            chatSessionRef.current = chat;
            const response = await sendMessageToChat(chat, "Kindly start the role-play scenario now.");
            const aiMessage: ChatMessage = { sender: 'ai', text: response.text || "Let's begin." };
            setMessages([aiMessage]);
            speak(aiMessage.text);
        } catch (error) {
            setMessages([{ sender: 'ai', text: 'Actually, I could not start the simulation just now. Kindly try again.' }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSend = async (textToSend?: string) => {
        const currentInput = (textToSend || input).trim();
        if (!currentInput || isLoading || !chatSessionRef.current) return;

        const userMessage: ChatMessage = { sender: 'user', text: currentInput };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await sendMessageToChat(chatSessionRef.current, currentInput);
            const aiMessage: ChatMessage = { sender: 'ai', text: response.text || "Please continue." };
            setMessages(prev => [...prev, aiMessage]);
            speak(aiMessage.text);
        } catch (error) {
            const errorMessage: ChatMessage = { sender: 'ai', text: 'I am sorry, there was a small error. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!selectedScenario) {
        return (
            <div className="max-w-2xl mx-auto p-6">
                <h2 className="text-2xl font-bold text-center mb-2 text-gray-900 dark:text-white">Role-Play Practice</h2>
                <p className="text-center text-gray-600 dark:text-gray-400 mb-8">Kindly choose a scenario to practice your professional English conversation.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SCENARIOS.map(scenario => (
                        <button 
                            key={scenario} 
                            onClick={() => startSimulation(scenario)} 
                            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 hover:border-blue-500 hover:shadow-lg text-left transition-all group"
                        >
                            <span className="text-lg font-medium text-gray-800 dark:text-gray-200 group-hover:text-blue-600 transition-colors">{scenario}</span>
                            <div className="mt-3 text-sm text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                                Start Practice <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-t-xl">
                <button onClick={() => setSelectedScenario(null)} className="text-sm font-medium text-blue-600 hover:underline mb-2 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    Back to Scenarios
                </button>
                <h2 className="text-xl font-bold truncate text-gray-800 dark:text-white">{selectedScenario}</h2>
            </div>
            <div className="flex-1 p-4 overflow-y-auto">
                 <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm">AI</div>}
                        <div className={`px-4 py-2 rounded-2xl max-w-lg ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none shadow-sm' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none border border-gray-200 dark:border-gray-600'}`}>
                            {msg.text}
                        </div>
                        {msg.sender === 'user' && <div className="w-8 h-8 rounded-full bg-gray-400 dark:bg-gray-600 flex items-center justify-center text-white font-bold text-sm">Me</div>}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-end gap-2 justify-start">
                        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm">AI</div>
                        <div className="px-4 py-3 rounded-2xl bg-gray-100 dark:bg-gray-700 rounded-bl-none">
                            <div className="flex items-center space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            </div>
                        </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Kindly type your response..."
                        className="flex-1 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        disabled={isLoading}
                    />
                     {isSupported && (
                        <button
                            onClick={startListening}
                            title="Politely speak your response"
                            disabled={isListening || isLoading}
                            className={`p-3 rounded-full transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500'}`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                        </button>
                    )}
                    <button 
                        onClick={() => handleSend()} 
                        disabled={isLoading || !input.trim()} 
                        className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 shadow-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RolePlaySimulator;
