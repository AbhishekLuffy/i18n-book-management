import React from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

function Navbar() {
  const { t } = useTranslation();

  return (
    <nav style={styles.navbar}>
      <div>
        <button style={styles.button}>{t('buttons.login')}</button>
        <button style={styles.button}>{t('buttons.logout')}</button>
      </div>
      <LanguageSwitcher />
    </nav>
  );
}

const styles = {
  navbar: {
    position: 'fixed',   // Fix navbar at the top
    top: 0,
    left: 0,
    right: 0,
    height: '50px',
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 20px',
    backgroundColor: '#121212',
    color: '#cfd8dc',
    alignItems: 'center',
    zIndex: 1000,       // Above other content
    boxShadow: '0 2px 5px rgba(0,0,0,0.5)',
  },
  button: {
    marginRight: '10px',
    padding: '8px 16px',
    backgroundColor: '#262626',
    border: 'none',
    borderRadius: '4px',
    color: '#cfd8dc',
    cursor: 'pointer',
    fontSize: '1rem',
  }
};

export default Navbar;
