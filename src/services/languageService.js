// Language service for language-related utilities

const LANGUAGE_NAMES = {
  'en': 'English',
  'es': 'Spanish',
  'fr': 'French',
  'de': 'German',
  'it': 'Italian',
  'pt': 'Portuguese',
  'ru': 'Russian',
  'zh': 'Chinese',
  'ja': 'Japanese',
  'ko': 'Korean',
  'ar': 'Arabic',
  'hi': 'Hindi',
  'nl': 'Dutch',
  'sv': 'Swedish',
  'da': 'Danish',
  'no': 'Norwegian',
  'fi': 'Finnish',
  'pl': 'Polish',
  'cs': 'Czech',
  'hu': 'Hungarian',
  'ro': 'Romanian',
  'bg': 'Bulgarian',
  'hr': 'Croatian',
  'sk': 'Slovak',
  'sl': 'Slovenian',
  'et': 'Estonian',
  'lv': 'Latvian',
  'lt': 'Lithuanian',
  'mt': 'Maltese',
  'tr': 'Turkish',
  'he': 'Hebrew',
  'th': 'Thai',
  'vi': 'Vietnamese',
  'id': 'Indonesian',
  'ms': 'Malay',
  'tl': 'Filipino',
  'sw': 'Swahili',
  'af': 'Afrikaans',
  'am': 'Amharic',
  'az': 'Azerbaijani',
  'be': 'Belarusian',
  'bn': 'Bengali',
  'bs': 'Bosnian',
  'ca': 'Catalan',
  'cy': 'Welsh',
  'el': 'Greek',
  'eo': 'Esperanto',
  'eu': 'Basque',
  'fa': 'Persian',
  'ga': 'Irish',
  'gl': 'Galician',
  'gu': 'Gujarati',
  'ha': 'Hausa',
  'hy': 'Armenian',
  'is': 'Icelandic',
  'ka': 'Georgian',
  'kk': 'Kazakh',
  'km': 'Khmer',
  'kn': 'Kannada',
  'ku': 'Kurdish',
  'ky': 'Kyrgyz',
  'la': 'Latin',
  'lo': 'Lao',
  'mk': 'Macedonian',
  'ml': 'Malayalam',
  'mn': 'Mongolian',
  'mr': 'Marathi',
  'my': 'Myanmar',
  'ne': 'Nepali',
  'or': 'Odia',
  'pa': 'Punjabi',
  'ps': 'Pashto',
  'sd': 'Sindhi',
  'si': 'Sinhala',
  'sq': 'Albanian',
  'sr': 'Serbian',
  'ta': 'Tamil',
  'te': 'Telugu',
  'tg': 'Tajik',
  'tk': 'Turkmen',
  'tl': 'Tagalog',
  'tt': 'Tatar',
  'ug': 'Uyghur',
  'uk': 'Ukrainian',
  'ur': 'Urdu',
  'uz': 'Uzbek',
  'xh': 'Xhosa',
  'yi': 'Yiddish',
  'yo': 'Yoruba',
  'zu': 'Zulu'
};

export const getLanguageDisplayName = (isoCode) => {
  return LANGUAGE_NAMES[isoCode] || isoCode.toUpperCase();
};

export const getAllLanguages = () => {
  return Object.entries(LANGUAGE_NAMES).map(([code, name]) => ({
    isoCode: code,
    name: name
  }));
};

export const detectLanguage = (text) => {
  // Simple language detection mock
  // In a real app, this would use a proper language detection library
  const patterns = {
    'es': /[ñáéíóúü]/i,
    'fr': /[àâäéèêëïîôöùûüÿç]/i,
    'de': /[äöüß]/i,
    'it': /[àèéìíîòóù]/i,
    'pt': /[ãâáàçéêíôõóú]/i,
  };

  for (const [lang, pattern] of Object.entries(patterns)) {
    if (pattern.test(text)) {
      return lang;
    }
  }

  return 'en'; // Default to English
};

export const isRTLLanguage = (isoCode) => {
  const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
  return rtlLanguages.includes(isoCode);
};

export const getLanguageFlag = (isoCode) => {
  const flags = {
    'en': '🇺🇸',
    'es': '🇪🇸',
    'fr': '🇫🇷',
    'de': '🇩🇪',
    'it': '🇮🇹',
    'pt': '🇵🇹',
    'ru': '🇷🇺',
    'zh': '🇨🇳',
    'ja': '🇯🇵',
    'ko': '🇰🇷',
    'ar': '🇸🇦',
    'hi': '🇮🇳',
  };

  return flags[isoCode] || '🌐';
};