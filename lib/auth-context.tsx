'use client'

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { User } from './types'
import { usePersistentData } from './persistent-data'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (userData: Omit<User, 'id' | 'role' | 'createdAt'> & { password: string }) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { users, setUsers } = usePersistentData()

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('theengineer_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Demo login - in production, this would be an API call
    const foundUser = users.find(u => u.email === email)
    
    // Demo passwords
    const validPasswords: Record<string, string> = {
      'admin@theengineer.com': 'admin123',
      'student@test.com': 'student123',
      'sara@test.com': 'student123'
    }

    if (!foundUser) {
      return { success: false, error: 'البريد الإلكتروني غير مسجل' }
    }

    if (validPasswords[email] !== password) {
      return { success: false, error: 'كلمة المرور غير صحيحة' }
    }

    setUser(foundUser)
    localStorage.setItem('theengineer_user', JSON.stringify(foundUser))
    return { success: true }
  }

  const register = async (userData: Omit<User, 'id' | 'role' | 'createdAt'> & { password: string }): Promise<{ success: boolean; error?: string }> => {
    // Check if email exists
    const existingUser = users.find(u => u.email === userData.email)
    if (existingUser) {
      return { success: false, error: 'البريد الإلكتروني مسجل مسبقاً' }
    }

    // Create new user
    const newUser: User = {
      id: `student-${Date.now()}`,
      email: userData.email,
      name: userData.name,
      phone: userData.phone,
      parentPhone: userData.parentPhone,
      governorate: userData.governorate,
      grade: userData.grade,
      role: 'student',
      createdAt: new Date().toISOString()
    }

    setUsers([...users, newUser])
    setUser(newUser)
    localStorage.setItem('theengineer_user', JSON.stringify(newUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('theengineer_user')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
