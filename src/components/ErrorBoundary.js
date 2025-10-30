import React from 'react';
import { withTranslation } from 'react-i18next';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      const { t } = this.props;
      return <h1>{t('errors.unexpected')}</h1>;
    }
    return this.props.children;
  }
}

export default withTranslation()(ErrorBoundary);
