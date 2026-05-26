'use client'

import { Feedback } from '@/lib/types'
import { CheckCircle2, AlertCircle, Lightbulb, BookOpen, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'

interface FeedbackCardProps {
  feedback: Feedback
  questionText: string
  userAnswer: string
  onNext: () => void
  isLast: boolean
}

export default function FeedbackCard({
  feedback,
  questionText,
  userAnswer,
  onNext,
  isLast,
}: FeedbackCardProps) {
  const [showIdeal, setShowIdeal] = useState(false)

  const scoreColor =
    feedback.score >= 8
      ? 'text-emerald-400'
      : feedback.score >= 5
      ? 'text-amber-400'
      : 'text-red-400'

  const scoreBg =
    feedback.score >= 8
      ? 'bg-emerald-400/10 border-emerald-400/30'
      : feedback.score >= 5
      ? 'bg-amber-400/10 border-amber-400/30'
      : 'bg-red-400/10 border-red-400/30'

  const scoreLabel =
    feedback.score >= 8 ? 'Отлично' : feedback.score >= 5 ? 'Неплохо' : 'Нужно поработать'

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-400">

      {/* Score */}
      <div className={`rounded-2xl border p-5 flex items-center gap-4 ${scoreBg}`}>
        <div className={`text-5xl font-bold tabular-nums ${scoreColor}`}>
          {feedback.score}
          <span className="text-2xl text-white/30">/10</span>
        </div>
        <div>
          <div className={`font-semibold ${scoreColor}`}>{scoreLabel}</div>
          <div className="text-white/40 text-sm mt-0.5">Оценка ответа</div>
        </div>
        {/* Score bar */}
        <div className="ml-auto flex-1 max-w-32">
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                feedback.score >= 8 ? 'bg-emerald-400' : feedback.score >= 5 ? 'bg-amber-400' : 'bg-red-400'
              }`}
              style={{ width: `${feedback.score * 10}%` }}
            />
          </div>
        </div>
      </div>

      {/* Strengths & Improvements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Strengths */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium mb-3">
            <CheckCircle2 size={15} />
            Сильные стороны
          </div>
          <ul className="space-y-2">
            {feedback.strengths.map((s, i) => (
              <li key={i} className="text-white/70 text-sm flex gap-2">
                <span className="text-emerald-400/60 mt-0.5">·</span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Improvements */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-amber-400 text-sm font-medium mb-3">
            <AlertCircle size={15} />
            Что улучшить
          </div>
          <ul className="space-y-2">
            {feedback.improvements.map((imp, i) => (
              <li key={i} className="text-white/70 text-sm flex gap-2">
                <span className="text-amber-400/60 mt-0.5">·</span>
                {imp}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tip */}
      <div className="bg-violet-500/10 border border-violet-500/20 rounded-2xl p-4 flex gap-3">
        <Lightbulb size={16} className="text-violet-400 shrink-0 mt-0.5" />
        <p className="text-white/70 text-sm">{feedback.tip}</p>
      </div>

      {/* Ideal Answer */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <button
          onClick={() => setShowIdeal(!showIdeal)}
          className="w-full flex items-center justify-between p-4 text-sm font-medium text-white/60 hover:text-white/80 transition-colors"
        >
          <span className="flex items-center gap-2">
            <BookOpen size={15} />
            Эталонный ответ
          </span>
          <ChevronRight
            size={14}
            className={`transition-transform duration-200 ${showIdeal ? 'rotate-90' : ''}`}
          />
        </button>
        {showIdeal && (
          <div className="px-4 pb-4 border-t border-white/5 pt-3">
            <div className="prose prose-invert prose-sm max-w-none text-white/70">
              <ReactMarkdown>{feedback.idealAnswer}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>

      {/* Next button */}
      <button
        onClick={onNext}
        className="w-full py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2
          bg-violet-600 hover:bg-violet-500 active:scale-[0.99] transition-all"
      >
        {isLast ? 'Получить итоговый отчёт' : 'Следующий вопрос'}
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
