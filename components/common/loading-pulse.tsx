'use client';

import * as React from 'react';

interface LoadingPulseProps {
  type?: 'page' | 'list' | 'detail';
}

export function LoadingPulse({ type = 'page' }: LoadingPulseProps) {
  if (type === 'list') {
    return (
      <div className="container mx-auto px-4 py-24 animate-pulse">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-video bg-surface-container-high rounded-3xl" />
              <div className="h-6 w-3/4 bg-surface-container-high rounded-full" />
              <div className="h-4 w-full bg-surface-container-high rounded-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'detail') {
    return (
      <div className="container mx-auto px-4 py-32 animate-pulse max-w-4xl">
        <div className="h-12 w-3/4 bg-surface-container-high rounded-full mb-8" />
        <div className="flex gap-4 mb-12">
          <div className="w-10 h-10 rounded-full bg-surface-container-high" />
          <div className="h-10 w-32 bg-surface-container-high rounded-full" />
        </div>
        <div className="aspect-[16/9] w-full bg-surface-container-high rounded-[2.5rem] mb-12" />
        <div className="space-y-4">
          <div className="h-4 w-full bg-surface-container-high rounded-full" />
          <div className="h-4 w-full bg-surface-container-high rounded-full" />
          <div className="h-4 w-2/3 bg-surface-container-high rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-32 animate-pulse text-center">
      <div className="max-w-md mx-auto space-y-8">
        <div className="w-24 h-2 bg-primary/10 rounded-full mx-auto" />
        <div className="h-12 w-full bg-surface-container-high rounded-full" />
        <div className="h-6 w-2/3 bg-surface-container-high rounded-full mx-auto" />
        <div className="aspect-video w-full bg-surface-container-high rounded-[2.5rem]" />
      </div>
    </div>
  );
}

export default LoadingPulse;
