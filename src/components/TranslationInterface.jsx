import React, { useState, useEffect } from 'react';
import LanguageSelector from './LanguageSelector';
import TranslationInput from './TranslationInput';
import ResultDisplay from './ResultDisplay';
import LoadingIndicator from './LoadingIndicator';
import { mockTranslate } from '../services/translationService';
import { getStoredLanguagePacks } from '../services/languagePackService';

const TranslationInterface = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('es');
  const [isLoading, setIsLoading] = useState(false);
  const [availableLanguages, setAvailableLanguages] = useState([]);

  useEffect(() => {
    // Load available offline languages
    const storedPacks = getStoredLanguagePacks();
    setAvailableLanguages(storedPacks.filter(pack => pack.availableOffline));
  }, []);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    try {
      // Simulate translation delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      const result = await mockTranslate(inputText, sourceLanguage, targetLanguage);
      setTranslatedText(result);
    } catch (error) {
      console.error('Translation error:', error);
      setTranslatedText('Translation error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-text-primary mb-2">
          Instant Translation
        </h2>
        <p className="text-text-secondary">
          Translate text offline with downloaded language packs
        </p>
      </div>

      <div className="card space-y-6">
        <LanguageSelector
          sourceLanguage={sourceLanguage}
          targetLanguage={targetLanguage}
          onSourceChange={setSourceLanguage}
          onTargetChange={setTargetLanguage}
          onSwap={swapLanguages}
          availableLanguages={availableLanguages}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <TranslationInput
              value={inputText}
              onChange={setInputText}
              onTranslate={handleTranslate}
              placeholder="Enter text to translate..."
              variant="primary"
            />
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <LoadingIndicator variant="spinner" />
            ) : (
              <ResultDisplay
                text={translatedText}
                language={targetLanguage}
              />
            )}
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleTranslate}
            disabled={!inputText.trim() || isLoading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed min-w-32"
          >
            {isLoading ? 'Translating...' : 'Translate'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TranslationInterface;