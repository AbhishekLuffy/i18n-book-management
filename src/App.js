import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import BookForm from './components/BookForm';
import InfoPanel from './components/InfoPanel';
import './i18n';
import './App.css';

function App() {
  const { t } = useTranslation();

  return (
    <div>
      <Navbar />
      <h1>{t('welcome')}</h1>
      <BookForm />
      <InfoPanel />
    </div>
  );
}

export default App;
