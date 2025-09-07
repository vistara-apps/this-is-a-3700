import React from 'react';
import { Copy, Volume2 } from 'lucide-react';

const ResultDisplay = ({ text, language }) => {
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const speakText = () => {
    if ('speechSynthesis' in window && text) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="relative">
      <div className="w-full h-32 p-4 border border-gray-300 rounded-md bg-gray-50 text-text-primary overflow-y-auto">
        {text || (
          <span className="text-text-secondary italic">
            Translation will appear here...
          </span>
        )}
      </div>
      
      {text && (
        <div className="absolute bottom-3 right-3 flex space-x-2">
          <button
            onClick={copyToClipboard}
            className="p-1 rounded-full hover:bg-gray-200 transition-colors"
            aria-label="Copy translation"
          >
            <Copy size={16} className="text-text-secondary" />
          </button>
          
          <button
            onClick={speakText}
            className="p-1 rounded-full hover:bg-gray-200 transition-colors"
            aria-label="Speak translation"
          >
            <Volume2 size={16} className="text-text-secondary" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;