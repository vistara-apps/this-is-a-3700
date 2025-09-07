import React, { useState } from 'react';
import PhrasebookCategory from './PhrasebookCategory';
import PhrasebookItem from './PhrasebookItem';
import { getPhrasebookData } from '../services/phrasebookService';

const Phrasebook = () => {
  const [selectedCategory, setSelectedCategory] = useState('greetings');
  const [selectedLanguage, setSelectedLanguage] = useState('es');

  const categories = [
    { id: 'greetings', name: 'Greetings', icon: '👋' },
    { id: 'food', name: 'Food & Dining', icon: '🍽️' },
    { id: 'directions', name: 'Directions', icon: '🗺️' },
    { id: 'shopping', name: 'Shopping', icon: '🛍️' },
    { id: 'emergency', name: 'Emergency', icon: '🚨' },
    { id: 'hotel', name: 'Hotel', icon: '🏨' },
  ];

  const phrases = getPhrasebookData(selectedCategory, selectedLanguage);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-text-primary mb-2">
          Essential Phrases
        </h2>
        <p className="text-text-secondary">
          Common phrases for travelers and everyday situations
        </p>
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4 sm:mb-0">
            Select Language
          </h3>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="p-2 border border-gray-300 rounded-md bg-surface text-text-primary focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="it">Italian</option>
            <option value="pt">Portuguese</option>
          </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {categories.map((category) => (
            <PhrasebookCategory
              key={category.id}
              category={category}
              isSelected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            />
          ))}
        </div>

        <div className="space-y-3">
          {phrases.map((phrase, index) => (
            <PhrasebookItem
              key={index}
              phrase={phrase}
              language={selectedLanguage}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Phrasebook;