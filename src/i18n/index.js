import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpBackend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

// Custom detector to use localStorage explicitly
const localStorageDetector = {
  name: 'localStorageDetector',
  lookup() {
    return localStorage.getItem('language');
  },
  cacheUserLanguage(lng) {
    localStorage.setItem('language', lng);
  }
};

i18n
  .use(HttpBackend)
  .use(LanguageDetector)   // keep default detectors (navigator, query string, cookie)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: true,
    interpolation: { escapeValue: false },
    backend: {
      loadPath: '/locales/{{lng}}/translation.json',
    },
    detection: {
      order: ['localStorageDetector', 'navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage'],
      detectors: [localStorageDetector] // add custom detector
    },
    react: { useSuspense: true },
  });

export default i18n;
