export type UserRole = 'investor' | 'creator'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  credibilityScore: number
  verified: boolean
  avatar?: string
  organization?: string
  bio?: string
  createdAt: string
}

export interface Milestone {
  id: string
  title: string
  completed: boolean
  dueDate: string
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  fundingGoal: number
  currentFunding: number
  timeline: string
  verified: boolean
  creatorId: string
  creatorName: string
  creatorAvatar?: string
  milestones: Milestone[]
  documents: string[]
  image: string
  tags: string[]
  createdAt: string
}

export interface Interest {
  projectId: string
  investorId: string
  timestamp: string
}
