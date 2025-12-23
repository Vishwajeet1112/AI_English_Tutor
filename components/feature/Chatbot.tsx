
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { UserLevel, ChatMessage } from '../../types';
import { SYSTEM_INSTRUCTIONS } from '../../constants';
import { createChatSession, sendMessageToChat } from '../../services/geminiService';
import { useSpeech } from '../../hooks/useSpeech';
import type { Chat } from '@google/genai';

interface ChatbotProps {
  userLevel: UserLevel;
}

const Chatbot: React.FC<ChatbotProps> = ({ userLevel }) => {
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
    const systemInstruction = SYSTEM_INSTRUCTIONS[userLevel];
    chatSessionRef.current = createChatSession(systemInstruction);
    setMessages([
      { sender: 'ai', text: `Namaste! I am most happy to be your AI tutor today. We shall work together on your ${userLevel} English skills. Kindly tell me, how may I assist you right now?` }
    ]);
  }, [userLevel]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (textToSend?: string) => {
    const currentInput = (textToSend || input).trim();
    if (!currentInput || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: currentInput };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      if (chatSessionRef.current) {
        const response = await sendMessageToChat(chatSessionRef.current, currentInput);
        const aiMessage: ChatMessage = { sender: 'ai', text: response.text || "I am extremely sorry, but I could not quite catch that. Could you please repeat?" };
        setMessages(prev => [...prev, aiMessage]);
        speak(aiMessage.text);
      }
    } catch (error) {
      const errorMessage: ChatMessage = { sender: 'ai', text: 'Actually, there is a small technical issue. Kindly try sending your message again after a moment.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="p-4 border-b border-gray-200 dark:border-gray-700 text-xl font-semibold">Talk with your AI Tutor</h2>
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">AI</div>}
              <div className={`px-4 py-2 rounded-2xl max-w-lg ${msg.sender === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}>
                {msg.text}
              </div>
              {msg.sender === 'user' && <div className="w-8 h-8 rounded-full bg-gray-400 dark:bg-gray-600 flex items-center justify-center text-white font-bold text-sm">Me</div>}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2 justify-start">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">AI</div>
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
            placeholder="Kindly type your message here..."
            className="flex-1 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          {isSupported && (
             <button
                onClick={startListening}
                title="Kindly speak into the microphone"
                disabled={isListening || isLoading}
                className={`p-3 rounded-full transition-all ${isListening ? 'bg-red-500 text-white scale-110' : 'bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
             </button>
          )}
          <button 
            onClick={() => handleSend()} 
            disabled={isLoading || !input.trim()} 
            className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
