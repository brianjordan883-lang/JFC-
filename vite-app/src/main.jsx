import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import I18nProvider from './i18n/I18nProvider';
import AuthProvider from './auth/AuthProvider';
import ThemeProvider from './theme/ThemeProvider';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';
import './theme.css';
import './responsive.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nProvider>
      <ThemeProvider>
        <ErrorBoundary>
          <AuthProvider>
            <App />
          </AuthProvider>
        </ErrorBoundary>
      </ThemeProvider>
    </I18nProvider>
  </React.StrictMode>
);
