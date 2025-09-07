import React from 'react';

const PhrasebookCategory = ({ category, isSelected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-lg border transition-all text-center ${
        isSelected
          ? 'border-primary bg-primary text-white'
          : 'border-gray-300 bg-surface text-text-primary hover:border-primary hover:bg-blue-50'
      }`}
    >
      <div className="text-2xl mb-1">{category.icon}</div>
      <div className="text-xs font-medium">{category.name}</div>
    </button>
  );
};

export default PhrasebookCategory;