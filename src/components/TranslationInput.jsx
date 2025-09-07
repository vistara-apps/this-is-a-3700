import React from 'react';
import { Mic, X } from 'lucide-react';

const TranslationInput = ({
  value,
  onChange,
  onTranslate,
  placeholder,
  variant = 'primary'
}) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onTranslate();
    }
  };

  const clearText = () => {
    onChange('');
  };

  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        className={`w-full h-32 p-4 border border-gray-300 rounded-md resize-none bg-surface text-text-primary focus:ring-2 focus:ring-primary focus:border-primary ${
          variant === 'primary' ? 'font-medium' : ''
        }`}
        rows={4}
      />
      
      <div className="absolute bottom-3 right-3 flex space-x-2">
        {value && (
          <button
            onClick={clearText}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Clear text"
          >
            <X size={16} className="text-text-secondary" />
          </button>
        )}
        
        <button
          className="p-1 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Voice input"
        >
          <Mic size={16} className="text-text-secondary" />
        </button>
      </div>
      
      <div className="absolute bottom-1 left-4 text-xs text-text-secondary">
        {value.length}/500
      </div>
    </div>
  );
};

export default TranslationInput;