'use client'

import { useState } from 'react'
import SetupForm from '@/components/SetupForm'
import InterviewChat from '@/components/InterviewChat'
import { InterviewConfig, InterviewSession, Question } from '@/lib/types'

export default function Home() {
  const [session, setSession] = useState<InterviewSession | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleStart(config: InterviewConfig) {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'generate-questions', config }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)

      const questions: Question[] = json.data
      setSession({
        config,
        questions,
        answers: [],
        currentQuestionIndex: 0,
        status: 'interviewing',
      })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Что-то пошло не так')
    } finally {
      setLoading(false)
    }
  }

  function handleRestart() {
    setSession(null)
    setError(null)
  }

  if (session) {
    return (
      <InterviewChat
        session={session}
        onSessionUpdate={setSession}
        onRestart={handleRestart}
      />
    )
  }

  return (
    <>
      {error && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm max-w-md text-center">
          {error}
        </div>
      )}
      <SetupForm onStart={handleStart} loading={loading} />
    </>
  )
}
