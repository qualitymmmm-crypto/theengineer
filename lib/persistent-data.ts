'use client'

import { useState, useEffect } from 'react'
import type { User, Course, Video, Quiz, AccessCode, StudentProgress, QuizResult } from './types'

// Initial mock data
const initialUsers: User[] = [
  {
    id: 'admin-1',
    email: 'admin@theengineer.com',
    name: 'المهندس علي',
    phone: '01000000000',
    parentPhone: '',
    governorate: 'القاهرة',
    grade: '',
    role: 'admin',
    createdAt: '2024-01-01'
  },
  {
    id: 'student-1',
    email: 'student@test.com',
    name: 'محمد أحمد',
    phone: '01111111111',
    parentPhone: '01222222222',
    governorate: 'الإسكندرية',
    grade: 'first',
    role: 'student',
    createdAt: '2024-01-15'
  },
  {
    id: 'student-2',
    email: 'sara@test.com',
    name: 'سارة محمود',
    phone: '01333333333',
    parentPhone: '01444444444',
    governorate: 'الجيزة',
    grade: 'second',
    role: 'student',
    createdAt: '2024-02-01'
  }
]

const initialCourses: Course[] = [
  {
    id: 'course-1',
    title: 'الرياضيات - الصف الأول الثانوي',
    description: 'شرح شامل لمنهج الرياضيات للصف الأول الثانوي يتضمن الجبر والهندسة وحساب المثلثات',
    grade: 'first',
    thumbnail: '/placeholder.svg?height=200&width=300',
    price: 500,
    videosCount: 24,
    quizzesCount: 8,
    createdAt: '2024-01-01'
  },
  {
    id: 'course-2',
    title: 'الرياضيات - الصف الثاني الثانوي',
    description: 'شرح شامل لمنهج الرياضيات للصف الثاني الثانوي يتضمن التفاضل والتكامل والجبر',
    grade: 'second',
    thumbnail: '/placeholder.svg?height=200&width=300',
    price: 600,
    videosCount: 30,
    quizzesCount: 10,
    createdAt: '2024-01-01'
  },
  {
    id: 'course-3',
    title: 'الرياضيات - الصف الثالث الثانوي',
    description: 'شرح شامل لمنهج الرياضيات للصف الثالث الثانوي - الثانوية العامة',
    grade: 'third',
    thumbnail: '/placeholder.svg?height=200&width=300',
    price: 800,
    videosCount: 40,
    quizzesCount: 15,
    createdAt: '2024-01-01'
  }
]

const initialVideos: Video[] = [
  {
    id: 'video-1',
    courseId: 'course-1',
    title: 'مقدمة في الجبر',
    description: 'شرح أساسيات الجبر والمعادلات الخطية',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '45:00',
    order: 1,
    createdAt: '2024-01-01'
  },
  {
    id: 'video-2',
    courseId: 'course-1',
    title: 'المعادلات التربيعية',
    description: 'شرح حل المعادلات التربيعية بطرق مختلفة',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '50:00',
    order: 2,
    createdAt: '2024-01-02'
  },
  {
    id: 'video-3',
    courseId: 'course-1',
    title: 'الدوال وخصائصها',
    description: 'شرح مفهوم الدوال وأنواعها وخصائصها',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '55:00',
    order: 3,
    createdAt: '2024-01-03'
  }
]

const initialQuizzes: Quiz[] = [
  {
    id: 'quiz-1',
    courseId: 'course-1',
    videoId: 'video-1',
    title: 'اختبار المعادلات الخطية',
    type: 'video',
    questions: [
      {
        id: 'q1',
        text: 'ما هو حل المعادلة 2x + 3 = 7؟',
        options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'],
        correctAnswer: 0
      },
      {
        id: 'q2',
        text: 'ما هو حل المعادلة 3x - 5 = 10؟',
        options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
        correctAnswer: 2
      }
    ],
    duration: 15,
    createdAt: '2024-01-01'
  }
]

const initialAccessCodes: AccessCode[] = [
  {
    id: 'code-1',
    code: 'ABC123',
    courseId: 'course-1',
    isUsed: false,
    createdAt: '2024-01-01'
  },
  {
    id: 'code-2',
    code: 'DEF456',
    courseId: 'course-2',
    isUsed: false,
    createdAt: '2024-01-01'
  },
  {
    id: 'code-3',
    code: 'GHI789',
    courseId: 'course-3',
    isUsed: false,
    createdAt: '2024-01-01'
  }
]

const initialStudentProgress: StudentProgress[] = [
  {
    id: 'progress-1',
    studentId: 'student-1',
    courseId: 'course-1',
    completedVideos: ['video-1'],
    quizScores: []
  }
]

const initialQuizResults: QuizResult[] = []

// Helper functions for localStorage
const getFromStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch {
    return defaultValue
  }
}

const saveToStorage = <T>(key: string, value: T) => {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }
}

// Custom hook for persistent data
export function usePersistentData() {
  const [users, setUsers] = useState<User[]>(() => getFromStorage('theengineer_users', initialUsers))
  const [courses, setCourses] = useState<Course[]>(() => getFromStorage('theengineer_courses', initialCourses))
  const [videos, setVideos] = useState<Video[]>(() => getFromStorage('theengineer_videos', initialVideos))
  const [quizzes, setQuizzes] = useState<Quiz[]>(() => getFromStorage('theengineer_quizzes', initialQuizzes))
  const [accessCodes, setAccessCodes] = useState<AccessCode[]>(() => getFromStorage('theengineer_accessCodes', initialAccessCodes))
  const [studentProgress, setStudentProgress] = useState<StudentProgress[]>(() => getFromStorage('theengineer_studentProgress', initialStudentProgress))
  const [quizResults, setQuizResults] = useState<QuizResult[]>(() => getFromStorage('theengineer_quizResults', initialQuizResults))

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveToStorage('theengineer_users', users)
  }, [users])

  useEffect(() => {
    saveToStorage('theengineer_courses', courses)
  }, [courses])

  useEffect(() => {
    saveToStorage('theengineer_videos', videos)
  }, [videos])

  useEffect(() => {
    saveToStorage('theengineer_quizzes', quizzes)
  }, [quizzes])

  useEffect(() => {
    saveToStorage('theengineer_accessCodes', accessCodes)
  }, [accessCodes])

  useEffect(() => {
    saveToStorage('theengineer_studentProgress', studentProgress)
  }, [studentProgress])

  useEffect(() => {
    saveToStorage('theengineer_quizResults', quizResults)
  }, [quizResults])

  return {
    users,
    setUsers,
    courses,
    setCourses,
    videos,
    setVideos,
    quizzes,
    setQuizzes,
    accessCodes,
    setAccessCodes,
    studentProgress,
    setStudentProgress,
    quizResults,
    setQuizResults
  }
}

// Export initial data for backward compatibility
export const mockUsers = initialUsers
export const mockCourses = initialCourses
export const mockVideos = initialVideos
export const mockQuizzes = initialQuizzes
export const mockAccessCodes = initialAccessCodes
export const mockStudentProgress = initialStudentProgress
export const mockQuizResults = initialQuizResults

// Additional exports for compatibility
export const grades = [
  { value: 'first', label: 'الصف الأول الثانوي' },
  { value: 'second', label: 'الصف الثاني الثانوي' },
  { value: 'third', label: 'الصف الثالث الثانوي' }
]

export const governorates = [
  'القاهرة',
  'الإسكندرية',
  'الجيزة',
  'أسيوط',
  'المنيا',
  'سوهاج',
  'قنا',
  'أسوان',
  'الفيوم',
  'بني سويف',
  'المنوفية',
  'الغربية',
  'كفر الشيخ',
  'دمياط',
  'البحيرة',
  'الشرقية',
  'الدقهلية',
  'بورسعيد',
  'الإسماعيلية',
  'السويس',
  'مطروح',
  'شمال سيناء',
  'جنوب سيناء',
  'الوادي الجديد',
  'البحر الأحمر'
]