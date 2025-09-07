import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Languages, Book, Settings } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'translate', label: 'Translate', icon: Languages },
    { id: 'phrasebook', label: 'Phrasebook', icon: Book },
    { id: 'languages', label: 'Languages', icon: Settings },
  ];

  return (
    <nav className="bg-surface shadow-card sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold text-primary">LinguaLink</h1>
            
            <div className="hidden sm:flex space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden sm:block">
            <ConnectButton />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="sm:hidden flex justify-around py-2 border-t">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                  activeTab === item.id
                    ? 'text-primary'
                    : 'text-text-secondary'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;