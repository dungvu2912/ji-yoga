'use client'

import React from 'react'

interface EditorCanvasProps {
  title: string
  content: any
  onAIWrite?: () => void
  aiLoading?: boolean
}

export function EditorCanvas({ title, content, onAIWrite, aiLoading }: EditorCanvasProps) {
  return (
    <section className="flex-1 h-full overflow-y-auto bg-surface p-8 lg:p-16 relative pb-32">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-widest">Article</span>
            <span className="text-on-surface-variant text-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">schedule</span>
              8 min read
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-on-surface leading-tight mb-6 font-serif">
            {title || 'The Art of Mindful Sequencing'}
          </h1>
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline-variant">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold border-2 border-white shadow-sm overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=teacher" alt="Author" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface">By Master Trầm</p>
              <p className="text-xs text-on-surface-variant italic font-medium">Teacher at My Trầm Yoga</p>
            </div>
          </div>
        </header>

        <article className="prose prose-lg max-w-none text-on-surface leading-loose">
          {content && typeof content === 'string' ? (
            <div dangerouslySetInnerHTML={{ __html: content }} />
          ) : (
            <>
              <p className="text-xl text-on-surface-variant font-medium mb-8 border-l-4 border-primary/30 pl-6 py-2 italic font-serif">
                "Yoga is not just about the poses; it's about the space you create between them. In this guide, we explore how to sequence with intention."
              </p>
              
              <div className="relative group min-h-[400px]">
                <div className="absolute -left-12 top-0 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2">
                    <button className="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container shadow-md border border-outline-variant hover:text-primary transition-all">
                        <span className="material-symbols-outlined text-lg">add</span>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container shadow-md border border-outline-variant hover:text-primary transition-all">
                        <span className="material-symbols-outlined text-lg">drag_indicator</span>
                    </button>
                </div>
                
                <p className="mb-6">
                  The journey of a thousand miles begins with a single breath. When we step onto the mat, we aren't just moving our bodies; we are recalibrating our entire system. The sequence we choose acts as the map for this internal journey.
                </p>

                <div className="my-10 aspect-video rounded-3xl overflow-hidden bg-surface-container-low border border-outline-variant group relative">
                    <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200" alt="Yoga Pose" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                        <p className="text-white font-serif italic text-lg leading-relaxed">
                            "Finding stillness in the transition is where the real teaching happens."
                        </p>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mt-12 mb-6 font-serif">1. The Physical Anchor</h2>
                <p>
                  Start by grounding. Whether it's Child's Pose (Balasana) or a simple seated meditation, the first five minutes define the container for the practice. Focus on the points of contact between the body and the earth.
                </p>
              </div>
            </>
          )}
        </article>

        {/* Floating Toolbar */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-surface/80 backdrop-blur-xl border border-outline-variant px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-4 z-50">
          <div className="flex items-center gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined">format_bold</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined">format_italic</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined">link</span>
            </button>
          </div>
          <div className="w-px h-6 bg-outline-variant"></div>
          <div className="flex items-center gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined">format_h1</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined">format_h2</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                <span className="material-symbols-outlined">format_quote</span>
            </button>
          </div>
          <div className="w-px h-6 bg-outline-variant"></div>
          <button 
            onClick={onAIWrite}
            disabled={aiLoading}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className={`material-symbols-outlined text-lg ${aiLoading ? 'animate-spin' : ''}`}>
              {aiLoading ? 'sync' : 'auto_fix_high'}
            </span>
            {aiLoading ? 'Generating...' : 'AI Write'}
          </button>
        </div>
      </div>
    </section>
  )
}
