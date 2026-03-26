'use client'

import { useMemo } from 'react'
import { createClient } from '@/lib/supabase'

export function useSupabase() {
  return useMemo(() => createClient(), [])
}
