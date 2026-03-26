'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';

interface ErrorStateProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onReset?: () => void;
}

export function ErrorState({
  title,
  description,
  buttonText,
  onReset
}: ErrorStateProps) {
  const t = useTranslations('common.error');

  return (
    <div className="container mx-auto px-4 py-32 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-8">
          <span className="material-symbols-outlined text-primary text-4xl">error</span>
        </div>
        <h2 className="text-3xl font-playfair font-bold text-primary mb-4 italic">
          {title || t('title')}
        </h2>
        <p className="text-secondary/70 mb-10 leading-relaxed">
          {description || t('description')}
        </p>
        {onReset && (
          <button
            onClick={onReset}
            className="px-10 py-4 bg-primary text-on-primary rounded-full font-bold hover:bg-primary/90 transition-all shadow-lg active:scale-95 uppercase tracking-widest text-xs"
          >
            {buttonText || t('button')}
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorState;
