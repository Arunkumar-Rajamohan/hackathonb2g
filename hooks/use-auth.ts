'use client'

import { useSyncExternalStore } from 'react'
import { getAuthState, subscribeAuth } from '@/lib/store'

export function useAuth() {
  const state = useSyncExternalStore(subscribeAuth, getAuthState, getAuthState)
  return state
}
