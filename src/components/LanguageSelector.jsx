import React from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { getLanguageDisplayName } from '../services/languageService';

const LanguageSelector = ({
  sourceLanguage,
  targetLanguage,
  onSourceChange,
  onTargetChange,
  onSwap,
  availableLanguages
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
      <div className="flex-1 w-full">
        <label className="block text-sm font-medium text-text-secondary mb-2">
          From
        </label>
        <select
          value={sourceLanguage}
          onChange={(e) => onSourceChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md bg-surface text-text-primary focus:ring-2 focus:ring-primary focus:border-primary"
        >
          {availableLanguages.map((lang) => (
            <option key={lang.isoCode} value={lang.isoCode}>
              {getLanguageDisplayName(lang.isoCode)}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={onSwap}
        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors mt-6 sm:mt-0"
        aria-label="Swap languages"
      >
        <ArrowLeftRight size={20} className="text-text-secondary" />
      </button>

      <div className="flex-1 w-full">
        <label className="block text-sm font-medium text-text-secondary mb-2">
          To
        </label>
        <select
          value={targetLanguage}
          onChange={(e) => onTargetChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md bg-surface text-text-primary focus:ring-2 focus:ring-primary focus:border-primary"
        >
          {availableLanguages.map((lang) => (
            <option key={lang.isoCode} value={lang.isoCode}>
              {getLanguageDisplayName(lang.isoCode)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default LanguageSelector;