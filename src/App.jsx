import React, { useState } from 'react';
import Navbar from './components/Navbar';
import TranslationInterface from './components/TranslationInterface';
import LanguageManagement from './components/LanguageManagement';
import Phrasebook from './components/Phrasebook';

function App() {
  const [activeTab, setActiveTab] = useState('translate');

  const renderContent = () => {
    switch (activeTab) {
      case 'translate':
        return <TranslationInterface />;
      case 'languages':
        return <LanguageManagement />;
      case 'phrasebook':
        return <Phrasebook />;
      default:
        return <TranslationInterface />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;