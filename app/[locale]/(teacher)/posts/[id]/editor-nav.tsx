'use client'

import React from 'react'
import Link from 'next/link'

interface EditorNavProps {
  title: string
  onTitleChange: (title: string) => void
  onPublish: () => void
  user: any
  saving?: boolean
  status?: string
}

export function EditorNav({ title, onTitleChange, onPublish, user, saving, status }: EditorNavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-surface-container-low border-b border-outline-variant flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-4 flex-1">
        <Link 
          href="/dashboard"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors"
        >
          <span className="material-symbols-outlined text-on-surface">arrow_back</span>
        </Link>
        <div className="h-8 w-px bg-outline-variant mx-2"></div>
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Untitled Story"
          className="bg-transparent border-none text-xl font-semibold text-on-surface focus:ring-0 placeholder:text-on-surface-variant w-full max-w-xl"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 mr-4 text-sm text-on-surface-variant min-w-[80px]">
          {saving ? (
            <>
              <span className="material-symbols-outlined text-sm animate-spin">sync</span>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-sm">cloud_done</span>
              <span>Saved</span>
            </>
          )}
        </div>
        
        {status === 'draft' && (
          <button className="px-4 py-2 text-primary hover:bg-primary/5 rounded-full font-medium transition-colors">
            Preview
          </button>
        )}
        
        <button 
          onClick={onPublish}
          className="px-6 py-2 bg-primary text-on-primary rounded-full font-medium hover:shadow-lg transition-all"
        >
          {status === 'published' ? 'Update' : 'Publish'}
        </button>

        <div className="ml-4 w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary font-bold overflow-hidden border-2 border-primary/20">
          {user?.avatar_url ? (
            <img src={user.avatar_url} alt="User" className="w-full h-full object-cover" />
          ) : (
            <span>{user?.email?.charAt(0).toUpperCase()}</span>
          )}
        </div>
      </div>
    </nav>
  )
}
