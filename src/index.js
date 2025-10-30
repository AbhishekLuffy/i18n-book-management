import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <Suspense fallback={<div>Loading translations...</div>}>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </Suspense>
);
