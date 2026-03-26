'use client'

import { useState, useEffect, useCallback } from 'react'
import { EditorNav } from './editor-nav'
import { EditorSidebarLeft } from './editor-sidebar-left'
import { EditorSidebarRight } from './editor-sidebar-right'
import { EditorCanvas } from './editor-canvas'
import { useRouter } from 'next/navigation'

interface ClientEditorProps {
  initialPost: any
  user: any
}

export function ClientEditor({ initialPost, user }: ClientEditorProps) {
  const [post, setPost] = useState(initialPost)
  const [saving, setSaving] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const router = useRouter()

  const savePost = useCallback(async (updates: any) => {
    setSaving(true)
    try {
      const res = await fetch(`/api/posts/${post.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })
      const result = await res.json()
      if (result.success) {
        setPost(result.data)
      } else {
        console.error('Save failed:', result.error)
      }
    } catch (err) {
      console.error('Error saving post:', err)
    } finally {
      setSaving(false)
    }
  }, [post.id])

  const handleTitleChange = (newTitle: string) => {
    setPost({ ...post, title: newTitle })
  }

  // Effect to handle "Auto-save" for title (debounced)
  useEffect(() => {
    if (post.title === initialPost.title) return
    const timer = setTimeout(() => {
      savePost({ title: post.title })
    }, 2000)
    return () => clearTimeout(timer)
  }, [post.title, initialPost.title, savePost])

  const handlePublish = async () => {
    await savePost({ status: 'published' })
    router.refresh()
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this post?')) return
    
    try {
      const res = await fetch(`/api/posts/${post.id}`, {
        method: 'DELETE',
      })
      const result = await res.json()
      if (result.success) {
        router.push('/dashboard/posts')
      }
    } catch (err) {
      console.error('Error deleting post:', err)
    }
  }

  const handleCategoryChange = (cat: string) => {
    setPost({ ...post, category: cat })
    savePost({ category: cat })
  }

  const handleAIWrite = async () => {
    setAiLoading(true)
    try {
      const res = await fetch('/api/ai/write-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Continue writing this blog post: ${post.title}. Context: ${typeof post.content === 'string' ? post.content : JSON.stringify(post.content)}`,
          style: 'educational',
          tone: 'mindful',
        }),
      })
      const result = await res.json()
      if (result.success) {
        // Append or replace content. For now, let's append.
        const newContent = (post.content_html || '') + result.data.content_html
        setPost({ ...post, content_html: newContent })
        savePost({ content: newContent }) // Schema says 'content'
      } else {
        alert(result.error || 'AI generation failed')
      }
    } catch (err) {
      console.error('AI Error:', err)
      alert('Failed to connect to AI service')
    } finally {
      setAiLoading(false)
    }
  }

  const outline = [
    { title: 'Introduction', active: true },
    { title: 'The Physical Anchor' },
    { title: 'Breath-to-Movement' },
    { title: 'Closing Thoughts' },
  ]

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <EditorNav 
        title={post.title} 
        onTitleChange={handleTitleChange} 
        onPublish={handlePublish}
        user={user}
        saving={saving}
        status={post.status}
      />
      
      <main className="flex h-full pt-16 overflow-hidden">
        <EditorSidebarLeft 
          outline={outline} 
          tags={post.tags || []} 
          onAddTag={() => {}} 
          onOpenAssistant={handleAIWrite}
          aiLoading={aiLoading}
        />
        
        <EditorCanvas 
          title={post.title} 
          content={post.content_html || post.content} 
          onAIWrite={handleAIWrite}
          aiLoading={aiLoading}
        />
        
        <EditorSidebarRight 
          coverUrl={post.cover_url}
          category={post.category || 'Teaching Methodology'}
          onCategoryChange={handleCategoryChange}
          onDelete={handleDelete}
        />
      </main>
    </div>
  )
}
