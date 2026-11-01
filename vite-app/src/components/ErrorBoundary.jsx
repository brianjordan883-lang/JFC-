import { Component } from 'react';
import { I18nContext } from '../i18n/I18nContext';
import './ErrorBoundary.css';

// Ловит ошибки рендера и показывает аккуратную страницу вместо белого экрана
export default class ErrorBoundary extends Component {
  static contextType = I18nContext;
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('React error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    const t = this.context?.t ?? ((k) => k);
    return (
      <div className="error-boundary">
        <h1>{t('errorBoundary.title')}</h1>
        <p>{t('errorBoundary.text')}</p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          {t('errorBoundary.reload')}
        </button>
      </div>
    );
  }
}
