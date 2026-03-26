'use client'

import React from 'react'

interface EditorSidebarRightProps {
  coverUrl?: string
  category: string
  onCategoryChange: (category: string) => void
  onDelete: () => void
}

export function EditorSidebarRight({ coverUrl, category, onCategoryChange, onDelete }: EditorSidebarRightProps) {
  return (
    <aside className="w-[300px] border-l border-outline-variant bg-surface h-full overflow-y-auto hidden md:flex flex-col p-6 space-y-8">
      <div>
        <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Post Settings</h3>
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium text-on-surface mb-2 block">Cover Image</label>
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-surface-container-low border border-outline-variant group cursor-pointer hover:border-primary transition-all">
              {coverUrl ? (
                <img src={coverUrl} alt="Cover" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-3xl mb-1 text-primary/40">image</span>
                  <span className="text-xs">Add Image</span>
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="px-4 py-2 bg-white text-on-surface rounded-full text-xs font-bold shadow-lg">Change</button>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-on-surface mb-2 block">Category</label>
            <div className="relative">
              <select 
                value={category}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-full px-4 py-2 bg-surface-container-low border border-outline-variant rounded-xl text-sm appearance-none focus:ring-2 focus:ring-primary/20 outline-none transition-all pr-10"
              >
                <option value="Teaching Methodology">Teaching Methodology</option>
                <option value="Anatomy">Anatomy</option>
                <option value="Philosophy">Philosophy</option>
                <option value="Business">Business</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl border border-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-on-surface">Private Story</span>
              <span className="text-[10px] text-on-surface-variant">Only you can view</span>
            </div>
            <div className="w-10 h-6 bg-outline-variant rounded-full relative cursor-pointer p-1">
                <div className="w-4 h-4 bg-white rounded-full transition-all"></div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-4">Post Management</h4>
            <div className="space-y-2">
                <button className="w-full py-2 flex items-center gap-3 px-3 rounded-xl hover:bg-black/5 text-sm text-on-surface-variant transition-colors">
                    <span className="material-symbols-outlined text-lg">schedule</span>
                    Schedule Post
                </button>
                <button 
                  onClick={onDelete}
                  className="w-full py-2 flex items-center gap-3 px-3 rounded-xl hover:bg-error/5 text-sm text-error transition-colors"
                >
                    <span className="material-symbols-outlined text-lg">delete</span>
                    Delete Permanently
                </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
