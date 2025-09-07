import React from 'react';
import { Download, Lock, CheckCircle, Loader } from 'lucide-react';
import { getLanguageDisplayName } from '../services/languageService';

const LanguagePackCard = ({
  pack,
  variant = 'available',
  onDownload,
  onPurchase,
  isLoading
}) => {
  const getIcon = () => {
    switch (variant) {
      case 'purchased':
        return <CheckCircle size={20} className="text-accent" />;
      case 'locked':
        return <Lock size={20} className="text-text-secondary" />;
      default:
        return <Download size={20} className="text-primary" />;
    }
  };

  const getButtonText = () => {
    if (isLoading) return 'Processing...';
    switch (variant) {
      case 'purchased':
        return 'Downloaded';
      case 'locked':
        return `Purchase $${pack.price}`;
      default:
        return 'Download';
    }
  };

  const getButtonAction = () => {
    switch (variant) {
      case 'locked':
        return onPurchase;
      case 'available':
        return onDownload;
      default:
        return null;
    }
  };

  const isDisabled = variant === 'purchased' || isLoading;

  return (
    <div className={`p-4 rounded-lg border transition-all ${
      variant === 'purchased' 
        ? 'border-accent bg-green-50' 
        : variant === 'locked'
        ? 'border-gray-300 bg-gray-50'
        : 'border-primary bg-blue-50 hover:shadow-md'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-text-primary">
            {getLanguageDisplayName(pack.isoCode)}
          </h4>
          <p className="text-sm text-text-secondary">
            {pack.sizeInMB} MB
          </p>
        </div>
        {getIcon()}
      </div>

      <button
        onClick={getButtonAction()}
        disabled={isDisabled}
        className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
          isDisabled
            ? 'bg-gray-200 text-text-secondary cursor-not-allowed'
            : variant === 'locked'
            ? 'btn-outline'
            : 'btn-primary'
        }`}
      >
        {isLoading && <Loader size={16} className="animate-spin inline mr-2" />}
        {getButtonText()}
      </button>

      {variant === 'locked' && (
        <p className="text-xs text-text-secondary mt-2 text-center">
          Premium language pack
        </p>
      )}
    </div>
  );
};

export default LanguagePackCard;