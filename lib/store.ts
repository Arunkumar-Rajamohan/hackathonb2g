import type { User, UserRole, Project } from './types'
import { mockUsers, mockProjects } from './mock-data'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

const authListeners = new Set<() => void>()
let authState: AuthState = {
  user: null,
  isAuthenticated: false,
}

export function getAuthState() {
  return authState
}

export function subscribeAuth(listener: () => void) {
  authListeners.add(listener)
  return () => authListeners.delete(listener)
}

function notifyAuth() {
  authListeners.forEach((l) => l())
}

export function login(email: string, _password: string): User | null {
  const found = mockUsers.find((u) => u.email === email)
  if (found) {
    authState = { user: found, isAuthenticated: true }
    notifyAuth()
    return found
  }
  return null
}

export function signup(name: string, email: string, _password: string, role: UserRole): User {
  const newUser: User = {
    id: `u${Date.now()}`,
    name,
    email,
    role,
    credibilityScore: 0,
    verified: false,
    createdAt: new Date().toISOString(),
  }
  mockUsers.push(newUser)
  authState = { user: newUser, isAuthenticated: true }
  notifyAuth()
  return newUser
}

export function logout() {
  authState = { user: null, isAuthenticated: false }
  notifyAuth()
}

export function loginAsDemoUser(role: UserRole): User {
  const user = mockUsers.find((u) => u.role === role) as User
  authState = { user, isAuthenticated: true }
  notifyAuth()
  return user
}

export function getProjects(): Project[] {
  return mockProjects
}

export function getProjectById(id: string): Project | undefined {
  return mockProjects.find((p) => p.id === id)
}

export function getProjectsByCreator(creatorId: string): Project[] {
  return mockProjects.filter((p) => p.creatorId === creatorId)
}
