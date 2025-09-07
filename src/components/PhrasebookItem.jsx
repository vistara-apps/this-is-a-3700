import React from 'react';
import { Volume2, Copy } from 'lucide-react';

const PhrasebookItem = ({ phrase, language }) => {
  const speakPhrase = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(phrase.translation);
      utterance.lang = language;
      speechSynthesis.speak(utterance);
    }
  };

  const copyPhrase = async () => {
    try {
      await navigator.clipboard.writeText(phrase.translation);
    } catch (err) {
      console.error('Failed to copy phrase:', err);
    }
  };

  return (
    <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="font-medium text-text-primary mb-1">
            {phrase.english}
          </p>
          <p className="text-lg text-primary font-semibold">
            {phrase.translation}
          </p>
          {phrase.pronunciation && (
            <p className="text-sm text-text-secondary italic mt-1">
              {phrase.pronunciation}
            </p>
          )}
        </div>
        
        <div className="flex space-x-2 ml-4">
          <button
            onClick={copyPhrase}
            className="p-1 rounded-full hover:bg-gray-200 transition-colors"
            aria-label="Copy phrase"
          >
            <Copy size={16} className="text-text-secondary" />
          </button>
          
          <button
            onClick={speakPhrase}
            className="p-1 rounded-full hover:bg-gray-200 transition-colors"
            aria-label="Speak phrase"
          >
            <Volume2 size={16} className="text-text-secondary" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhrasebookItem;