import React from 'react';
import { useTranslation } from 'react-i18next';

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
    document.dir = ['ar', 'he', 'fa'].includes(lng) ? 'rtl' : 'ltr';
  };

  return (
    <select onChange={e => changeLanguage(e.target.value)} value={i18n.language}>
      <option value="en">English</option>
      <option value="fr">Français</option>
      <option value="hi">हिन्दी</option>
    </select>
  );
}

export default LanguageSwitcher;
