// Language pack management service

const AVAILABLE_LANGUAGE_PACKS = [
  { packId: 'en', languageName: 'English', isoCode: 'en', sizeInMB: 15, availableOffline: true, price: null, isPremium: false },
  { packId: 'es', languageName: 'Spanish', isoCode: 'es', sizeInMB: 18, availableOffline: true, price: null, isPremium: false },
  { packId: 'fr', languageName: 'French', isoCode: 'fr', sizeInMB: 20, availableOffline: false, price: 2.99, isPremium: true },
  { packId: 'de', languageName: 'German', isoCode: 'de', sizeInMB: 22, availableOffline: false, price: 2.99, isPremium: true },
  { packId: 'it', languageName: 'Italian', isoCode: 'it', sizeInMB: 19, availableOffline: false, price: 2.99, isPremium: true },
  { packId: 'pt', languageName: 'Portuguese', isoCode: 'pt', sizeInMB: 17, availableOffline: false, price: 2.99, isPremium: true },
  { packId: 'ru', languageName: 'Russian', isoCode: 'ru', sizeInMB: 25, availableOffline: false, price: 3.99, isPremium: true },
  { packId: 'zh', languageName: 'Chinese', isoCode: 'zh', sizeInMB: 30, availableOffline: false, price: 4.99, isPremium: true },
  { packId: 'ja', languageName: 'Japanese', isoCode: 'ja', sizeInMB: 28, availableOffline: false, price: 4.99, isPremium: true },
  { packId: 'ko', languageName: 'Korean', isoCode: 'ko', sizeInMB: 26, availableOffline: false, price: 3.99, isPremium: true },
  { packId: 'ar', languageName: 'Arabic', isoCode: 'ar', sizeInMB: 24, availableOffline: false, price: 3.99, isPremium: true },
  { packId: 'hi', languageName: 'Hindi', isoCode: 'hi', sizeInMB: 23, availableOffline: false, price: 3.99, isPremium: true },
];

export const getAvailableLanguagePacks = () => {
  return AVAILABLE_LANGUAGE_PACKS;
};

export const getStoredLanguagePacks = () => {
  const stored = localStorage.getItem('downloadedLanguagePacks');
  if (!stored) {
    // Initialize with default free languages
    const defaultPacks = AVAILABLE_LANGUAGE_PACKS.filter(pack => !pack.isPremium);
    localStorage.setItem('downloadedLanguagePacks', JSON.stringify(defaultPacks));
    return defaultPacks;
  }
  return JSON.parse(stored);
};

export const downloadLanguagePack = async (packId) => {
  const pack = AVAILABLE_LANGUAGE_PACKS.find(p => p.packId === packId);
  if (!pack) {
    throw new Error('Language pack not found');
  }

  // Simulate download process
  await new Promise(resolve => setTimeout(resolve, 2000));

  const storedPacks = getStoredLanguagePacks();
  const isAlreadyDownloaded = storedPacks.some(p => p.packId === packId);

  if (!isAlreadyDownloaded) {
    const updatedPack = { ...pack, availableOffline: true };
    const updatedPacks = [...storedPacks, updatedPack];
    localStorage.setItem('downloadedLanguagePacks', JSON.stringify(updatedPacks));
  }

  return true;
};

export const removeLanguagePack = async (packId) => {
  const storedPacks = getStoredLanguagePacks();
  const updatedPacks = storedPacks.filter(pack => pack.packId !== packId);
  localStorage.setItem('downloadedLanguagePacks', JSON.stringify(updatedPacks));
  return true;
};

export const getLanguagePackInfo = (packId) => {
  return AVAILABLE_LANGUAGE_PACKS.find(pack => pack.packId === packId);
};

export const isLanguagePackAvailable = (packId) => {
  const storedPacks = getStoredLanguagePacks();
  return storedPacks.some(pack => pack.packId === packId && pack.availableOffline);
};