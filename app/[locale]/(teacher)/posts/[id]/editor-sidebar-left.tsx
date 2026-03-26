'use client'

import React from 'react'

interface EditorSidebarLeftProps {
  outline: { title: string; active?: boolean }[]
  tags: string[]
  onAddTag: () => void
  onOpenAssistant?: () => void
  aiLoading?: boolean
}

export function EditorSidebarLeft({ outline, tags, onAddTag, onOpenAssistant, aiLoading }: EditorSidebarLeftProps) {
  return (
    <aside className="w-[300px] border-r border-outline-variant bg-surface h-full overflow-y-auto hidden lg:flex flex-col p-6 space-y-8">
      <div>
        <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Story Outline</h3>
        <div className="space-y-1">
          {outline.map((item, idx) => (
            <div 
              key={idx}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${
                item.active 
                  ? 'bg-primary-container/20 text-primary font-medium border-l-4 border-primary' 
                  : 'text-on-surface-variant hover:bg-black/5'
              }`}
            >
              <span className="text-sm">{idx + 1}. {item.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-outline-variant"></div>

      <div>
        <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">SEO Keywords</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span 
              key={idx} 
              className="inline-flex items-center gap-1 px-3 py-1 bg-surface-container-low border border-outline-variant rounded-full text-xs font-medium text-on-surface hover:bg-primary/5 transition-colors cursor-pointer"
            >
              {tag}
              <span className="material-symbols-outlined text-xs">close</span>
            </span>
          ))}
        </div>
        <button 
          onClick={onAddTag}
          className="w-full py-2 border-2 border-dashed border-outline-variant rounded-xl text-sm text-on-surface-variant hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add Keyword
        </button>
      </div>

      <div className="mt-auto bg-primary-container p-4 rounded-2xl relative overflow-hidden group border border-primary/20">
        <div className="relative z-10">
          <h4 className="text-on-primary font-bold mb-1">AI Assistant</h4>
          <p className="text-on-primary/80 text-xs mb-3">Refine your tone or generate ideas.</p>
          <button 
            onClick={onOpenAssistant}
            disabled={aiLoading}
            className="w-full py-2 bg-on-primary text-primary rounded-xl text-sm font-bold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {aiLoading && <span className="material-symbols-outlined text-sm animate-spin">sync</span>}
            {aiLoading ? 'Thinking...' : 'Open Assistant'}
          </button>
        </div>
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
      </div>
    </aside>
  )
}
