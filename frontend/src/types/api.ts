// Common API interface definitions for Agentic SOC Platform

export interface ApiResponse<T = unknown> {
  data: T
  message?: string
  status: number
}

export interface PaginatedResult<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface UserProfile {
  id: number
  username: string
  email: string
  role: 'admin' | 'analyst' | 'viewer'
  first_name?: string
  last_name?: string
  is_active: boolean
}
