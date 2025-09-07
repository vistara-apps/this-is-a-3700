import React, { useState, useEffect } from 'react';
import LanguagePackCard from './LanguagePackCard';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { getAvailableLanguagePacks, downloadLanguagePack, getStoredLanguagePacks } from '../services/languagePackService';

const LanguageManagement = () => {
  const [languagePacks, setLanguagePacks] = useState([]);
  const [downloadedPacks, setDownloadedPacks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { createSession } = usePaymentContext();
  const [hasPaidForAll, setHasPaidForAll] = useState(false);

  useEffect(() => {
    loadLanguagePacks();
    loadDownloadedPacks();
  }, []);

  const loadLanguagePacks = () => {
    const packs = getAvailableLanguagePacks();
    setLanguagePacks(packs);
  };

  const loadDownloadedPacks = () => {
    const stored = getStoredLanguagePacks();
    setDownloadedPacks(stored);
  };

  const handleDownload = async (packId) => {
    setIsLoading(true);
    try {
      await downloadLanguagePack(packId);
      loadDownloadedPacks();
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = async (packId) => {
    try {
      await createSession();
      // After successful payment, unlock the pack
      const pack = languagePacks.find(p => p.packId === packId);
      if (pack) {
        pack.isPremium = false; // Unlock the pack
        setLanguagePacks([...languagePacks]);
      }
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  const handlePurchaseAll = async () => {
    try {
      await createSession();
      setHasPaidForAll(true);
      // Unlock all premium packs
      const updatedPacks = languagePacks.map(pack => ({
        ...pack,
        isPremium: false
      }));
      setLanguagePacks(updatedPacks);
    } catch (error) {
      console.error('Purchase all failed:', error);
    }
  };

  const getPackVariant = (pack) => {
    if (downloadedPacks.some(d => d.packId === pack.packId)) {
      return 'purchased';
    }
    if (pack.isPremium && !hasPaidForAll) {
      return 'locked';
    }
    return 'available';
  };

  const totalSize = downloadedPacks.reduce((sum, pack) => sum + pack.sizeInMB, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-text-primary mb-2">
          Language Packs
        </h2>
        <p className="text-text-secondary">
          Download languages for offline translation
        </p>
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-text-primary">Storage Usage</h3>
            <p className="text-text-secondary">
              {totalSize} MB used • {downloadedPacks.length} languages downloaded
            </p>
          </div>
          
          <button
            onClick={handlePurchaseAll}
            disabled={hasPaidForAll}
            className={`mt-4 sm:mt-0 ${hasPaidForAll ? 'btn-secondary' : 'btn-primary'}`}
          >
            {hasPaidForAll ? 'All Languages Unlocked' : 'Unlock All Languages ($19.99)'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {languagePacks.map((pack) => (
            <LanguagePackCard
              key={pack.packId}
              pack={pack}
              variant={getPackVariant(pack)}
              onDownload={() => handleDownload(pack.packId)}
              onPurchase={() => handlePurchase(pack.packId)}
              isLoading={isLoading}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageManagement;