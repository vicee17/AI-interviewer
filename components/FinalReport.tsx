'use client'

import { FinalReport, InterviewConfig } from '@/lib/types'
import { Trophy, TrendingUp, TrendingDown, RotateCcw, Star } from 'lucide-react'

interface FinalReportProps {
  report: FinalReport
  config: InterviewConfig
  onRestart: () => void
}

export default function FinalReportView({ report, config, onRestart }: FinalReportProps) {
  const pct = report.percentage

  const color =
    pct >= 80 ? 'emerald' : pct >= 50 ? 'amber' : 'red'

  const colorMap: Record<string, { ring: string; text: string; bg: string; border: string }> = {
    emerald: {
      ring: 'stroke-emerald-400',
      text: 'text-emerald-400',
      bg: 'bg-emerald-400/10',
      border: 'border-emerald-400/30',
    },
    amber: {
      ring: 'stroke-amber-400',
      text: 'text-amber-400',
      bg: 'bg-amber-400/10',
      border: 'border-amber-400/30',
    },
    red: {
      ring: 'stroke-red-400',
      text: 'text-red-400',
      bg: 'bg-red-400/10',
      border: 'border-red-400/30',
    },
  }

  const c = colorMap[color]
  const circumference = 2 * Math.PI * 54
  const dashOffset = circumference - (pct / 100) * circumference

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-5">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm mb-3">
            <Trophy size={14} />
            Итоговый отчёт
          </div>
          <h1 className="text-3xl font-bold">Интервью завершено</h1>
          <p className="text-white/40 text-sm mt-1">
            {config.level} {config.role} · {report.answers.length} вопросов
          </p>
        </div>

        {/* Score ring */}
        <div className="flex justify-center">
          <div className="relative w-36 h-36">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
              <circle
                cx="60" cy="60" r="54" fill="none"
                strokeWidth="8" strokeLinecap="round"
                className={c.ring}
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-3xl font-bold ${c.text}`}>{pct}%</span>
              <span className="text-white/30 text-xs">{report.totalScore}/{report.maxScore}</span>
            </div>
          </div>
        </div>

        {/* Recommendation */}
        <div className={`rounded-2xl border p-4 text-center ${c.bg} ${c.border}`}>
          <div className={`font-semibold ${c.text} mb-1`}>Вердикт</div>
          <p className="text-white/70 text-sm">{report.recommendation}</p>
        </div>

        {/* Summary */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <p className="text-white/70 text-sm leading-relaxed">{report.summary}</p>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium mb-3">
              <TrendingUp size={14} />
              Сильные стороны
            </div>
            <ul className="space-y-2">
              {report.topStrengths.map((s, i) => (
                <li key={i} className="text-white/60 text-sm flex gap-2">
                  <span className="text-emerald-400/50">·</span> {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-amber-400 text-sm font-medium mb-3">
              <TrendingDown size={14} />
              Зоны роста
            </div>
            <ul className="space-y-2">
              {report.topWeaknesses.map((w, i) => (
                <li key={i} className="text-white/60 text-sm flex gap-2">
                  <span className="text-amber-400/50">·</span> {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Per-question scores */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-white/50 text-sm font-medium mb-4">
            <Star size={14} />
            Оценки по вопросам
          </div>
          <div className="space-y-3">
            {report.answers.map((a, i) => {
              const s = a.feedback.score
              const sc = s >= 8 ? 'bg-emerald-400' : s >= 5 ? 'bg-amber-400' : 'bg-red-400'
              const st = s >= 8 ? 'text-emerald-400' : s >= 5 ? 'text-amber-400' : 'text-red-400'
              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-white/30 text-xs w-4">{i + 1}</span>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${sc}`} style={{ width: `${s * 10}%` }} />
                  </div>
                  <span className={`text-sm font-medium tabular-nums w-8 text-right ${st}`}>
                    {s}/10
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Restart */}
        <button
          onClick={onRestart}
          className="w-full py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2
            border border-white/10 bg-white/5 hover:bg-white/10 active:scale-[0.99] transition-all"
        >
          <RotateCcw size={15} />
          Начать новое интервью
        </button>
      </div>
    </div>
  )
}
