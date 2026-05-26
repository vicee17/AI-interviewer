'use client'

import { useState, useRef, useEffect } from 'react'
import { InterviewSession, InterviewConfig, Feedback, Answer, FinalReport } from '@/lib/types'
import FeedbackCard from './FeedbackCard'
import FinalReportView from './FinalReport'
import { Send, Mic, Tag } from 'lucide-react'

interface InterviewChatProps {
  session: InterviewSession
  onSessionUpdate: (session: InterviewSession) => void
  onRestart: () => void
}

export default function InterviewChat({ session, onSessionUpdate, onRestart }: InterviewChatProps) {
  const [userInput, setUserInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const currentQuestion = session.questions[session.currentQuestionIndex]
  const progress = session.currentQuestionIndex / session.questions.length

  useEffect(() => {
    textareaRef.current?.focus()
  }, [session.currentQuestionIndex])

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px'
  }, [userInput])

  async function submitAnswer() {
    if (!userInput.trim() || loading) return
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'get-feedback',
          config: session.config,
          questionText: currentQuestion.text,
          userAnswer: userInput.trim(),
        }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)

      const feedback: Feedback = json.data
      const answer: Answer = {
        questionId: currentQuestion.id,
        questionText: currentQuestion.text,
        userAnswer: userInput.trim(),
        feedback,
      }

      onSessionUpdate({
        ...session,
        answers: [...session.answers, answer],
        status: 'feedback',
      })
      setUserInput('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка')
    } finally {
      setLoading(false)
    }
  }

  async function handleNext() {
    const nextIndex = session.currentQuestionIndex + 1
    const isLast = nextIndex >= session.questions.length

    if (isLast) {
      setLoading(true)
      try {
        const res = await fetch('/api/interview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'get-report',
            config: session.config,
            answers: session.answers,
          }),
        })
        const json = await res.json()
        if (!res.ok) throw new Error(json.error)

        onSessionUpdate({
          ...session,
          status: 'completed',
          finalReport: json.data as FinalReport,
        })
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Ошибка')
      } finally {
        setLoading(false)
      }
    } else {
      onSessionUpdate({
        ...session,
        currentQuestionIndex: nextIndex,
        status: 'interviewing',
      })
    }
  }

  if (session.status === 'completed' && session.finalReport) {
    return (
      <FinalReportView
        report={session.finalReport}
        config={session.config}
        onRestart={onRestart}
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">

      {/* Top bar */}
      <div className="border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onRestart} className="text-white/30 hover:text-white/60 text-sm transition-colors">
            ← Выйти
          </button>
          <div className="w-px h-4 bg-white/10" />
          <span className="text-white/50 text-sm capitalize">{session.config.level} {session.config.role}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/30 text-sm">
            {session.currentQuestionIndex + 1} / {session.questions.length}
          </span>
          {/* Progress */}
          <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500 rounded-full transition-all duration-500"
              style={{ width: `${((session.currentQuestionIndex + (session.status === 'feedback' ? 1 : 0)) / session.questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-6">

        {/* Question */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-violet-500/20 border border-violet-500/40 flex items-center justify-center text-violet-400 text-xs font-bold">
              {session.currentQuestionIndex + 1}
            </span>
            {currentQuestion?.category && (
              <span className="flex items-center gap-1 text-white/30 text-xs">
                <Tag size={10} />
                {currentQuestion.category}
              </span>
            )}
          </div>
          <h2 className="text-xl font-semibold leading-snug text-white/90">
            {currentQuestion?.text}
          </h2>
        </div>

        {/* Feedback view */}
        {session.status === 'feedback' && session.answers.length > 0 && (
          <FeedbackCard
            feedback={session.answers[session.answers.length - 1].feedback}
            questionText={currentQuestion.text}
            userAnswer={session.answers[session.answers.length - 1].userAnswer}
            onNext={handleNext}
            isLast={session.currentQuestionIndex + 1 >= session.questions.length}
          />
        )}

        {/* Answer input */}
        {session.status === 'interviewing' && (
          <div className="flex-1 flex flex-col">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={userInput}
                onChange={e => setUserInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submitAnswer()
                }}
                placeholder="Напиши свой ответ... (Cmd+Enter для отправки)"
                className="w-full min-h-[160px] bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/40 transition-colors resize-none"
              />
            </div>

            {error && (
              <div className="mt-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={submitAnswer}
              disabled={!userInput.trim() || loading}
              className="mt-4 py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2
                bg-violet-600 hover:bg-violet-500 active:scale-[0.99] transition-all
                disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Анализируем ответ...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Отправить ответ
                </>
              )}
            </button>

            <p className="text-center text-white/20 text-xs mt-2">Cmd+Enter для быстрой отправки</p>
          </div>
        )}

        {/* Loading for next/report */}
        {loading && session.status === 'feedback' && (
          <div className="mt-4 flex items-center justify-center gap-2 text-white/40 text-sm py-6">
            <div className="w-4 h-4 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
            Генерируем итоговый отчёт...
          </div>
        )}
      </div>
    </div>
  )
}
