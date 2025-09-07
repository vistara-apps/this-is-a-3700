// Mock translation service for demo purposes
// In a real app, this would integrate with on-device ML models

const mockTranslations = {
  'en-es': {
    'hello': 'hola',
    'goodbye': 'adiós',
    'thank you': 'gracias',
    'please': 'por favor',
    'yes': 'sí',
    'no': 'no',
    'excuse me': 'disculpe',
    'how much': 'cuánto cuesta',
    'where is': 'dónde está',
    'i need help': 'necesito ayuda',
  },
  'en-fr': {
    'hello': 'bonjour',
    'goodbye': 'au revoir',
    'thank you': 'merci',
    'please': 's\'il vous plaît',
    'yes': 'oui',
    'no': 'non',
    'excuse me': 'excusez-moi',
    'how much': 'combien',
    'where is': 'où est',
    'i need help': 'j\'ai besoin d\'aide',
  },
  'en-de': {
    'hello': 'hallo',
    'goodbye': 'auf wiedersehen',
    'thank you': 'danke',
    'please': 'bitte',
    'yes': 'ja',
    'no': 'nein',
    'excuse me': 'entschuldigung',
    'how much': 'wie viel',
    'where is': 'wo ist',
    'i need help': 'ich brauche hilfe',
  }
};

export const mockTranslate = async (text, sourceLanguage, targetLanguage) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));

  const translationKey = `${sourceLanguage}-${targetLanguage}`;
  const translations = mockTranslations[translationKey];

  if (!translations) {
    return `[Translation from ${sourceLanguage} to ${targetLanguage}]: ${text}`;
  }

  const lowerText = text.toLowerCase().trim();
  const translation = translations[lowerText];

  if (translation) {
    return translation;
  }

  // For unknown phrases, return a mock translation
  return `[${targetLanguage.toUpperCase()}] ${text}`;
};

export const getTranslationHistory = () => {
  const history = localStorage.getItem('translationHistory');
  return history ? JSON.parse(history) : [];
};

export const saveTranslation = (sourceText, translatedText, sourceLanguage, targetLanguage) => {
  const history = getTranslationHistory();
  const newEntry = {
    id: Date.now(),
    sourceText,
    translatedText,
    sourceLanguage,
    targetLanguage,
    timestamp: new Date().toISOString()
  };

  history.unshift(newEntry);
  // Keep only last 50 translations
  const limitedHistory = history.slice(0, 50);

  localStorage.setItem('translationHistory', JSON.stringify(limitedHistory));
};