export type Role = 'frontend' | 'backend' | 'fullstack' | 'ml' | 'devops' | 'mobile'
export type Level = 'junior' | 'middle' | 'senior' | 'lead'

export interface InterviewConfig {
  role: Role
  level: Level
  questionCount: number
  jobDescription: string
  language: 'ru' | 'en'
}

export interface Question {
  id: number
  text: string
  category: string
}

export interface Answer {
  questionId: number
  questionText: string
  userAnswer: string
  feedback: Feedback
}

export interface Feedback {
  score: number
  strengths: string[]
  improvements: string[]
  idealAnswer: string
  tip: string
}

export interface FinalReport {
  totalScore: number
  maxScore: number
  percentage: number
  summary: string
  topStrengths: string[]
  topWeaknesses: string[]
  recommendation: string
  answers: Answer[]
}

export interface InterviewSession {
  config: InterviewConfig
  questions: Question[]
  answers: Answer[]
  currentQuestionIndex: number
  status: 'setup' | 'interviewing' | 'feedback' | 'completed'
  finalReport?: FinalReport
}
