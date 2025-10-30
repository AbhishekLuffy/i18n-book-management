import React from 'react';
import { useTranslation } from 'react-i18next';

import { formatDate, formatNumber } from '../utils/formatters';

function InfoPanel() {
  const { i18n, t } = useTranslation();

  const today = new Date();
  const price = 1234567.89;

  return (
    <div>
      <p>{t('today_is')} {formatDate(today, i18n.language)}</p>
      <p>{t('price_example')}: {formatNumber(price, i18n.language)}</p>
    </div>
  );
}

export default InfoPanel;