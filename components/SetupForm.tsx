'use client'

import { useState } from 'react'
import { InterviewConfig, Role, Level } from '@/lib/types'
import {
  Code2, Server, Layers, Brain, Terminal, Smartphone, ChevronRight, Sparkles,
} from 'lucide-react'

interface SetupFormProps {
  onStart: (config: InterviewConfig) => void
  loading: boolean
}

const ROLES: { value: Role; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: 'frontend', label: 'Frontend', icon: <Code2 size={20} />, desc: 'React, Vue, CSS, JS' },
  { value: 'backend', label: 'Backend', icon: <Server size={20} />, desc: 'APIs, DBs, Architecture' },
  { value: 'fullstack', label: 'Fullstack', icon: <Layers size={20} />, desc: 'End-to-end development' },
  { value: 'ml', label: 'ML / AI', icon: <Brain size={20} />, desc: 'Models, Data, MLOps' },
  { value: 'devops', label: 'DevOps', icon: <Terminal size={20} />, desc: 'CI/CD, Cloud, K8s' },
  { value: 'mobile', label: 'Mobile', icon: <Smartphone size={20} />, desc: 'iOS, Android, RN' },
]

const LEVELS: { value: Level; label: string; color: string }[] = [
  { value: 'junior', label: 'Junior', color: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10' },
  { value: 'middle', label: 'Middle', color: 'text-blue-400 border-blue-400/40 bg-blue-400/10' },
  { value: 'senior', label: 'Senior', color: 'text-violet-400 border-violet-400/40 bg-violet-400/10' },
  { value: 'lead', label: 'Lead', color: 'text-amber-400 border-amber-400/40 bg-amber-400/10' },
]

export default function SetupForm({ onStart, loading }: SetupFormProps) {
  const [config, setConfig] = useState<Partial<InterviewConfig>>({
    role: 'frontend',
    level: 'middle',
    questionCount: 5,
    jobDescription: '',
    language: 'ru',
  })

  const update = (patch: Partial<InterviewConfig>) =>
    setConfig(prev => ({ ...prev, ...patch }))

  const canStart = config.role && config.level

  const handleSubmit = () => {
    if (canStart) onStart(config as InterviewConfig)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm mb-4">
            <Sparkles size={14} />
            AI Interview Trainer
          </div>
          <h1 className="text-4xl font-bold mb-2 bg-linear-to-r from-white to-white/50 bg-clip-text text-transparent">
            Подготовься к интервью
          </h1>
          <p className="text-white/40 text-sm">
            Настрой параметры и начни тренировку с AI-интервьюером
          </p>
        </div>

        <div className="space-y-6">

          {/* Role */}
          <Section title="Роль">
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map(r => (
                <button
                  key={r.value}
                  onClick={() => update({ role: r.value })}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    config.role === r.value
                      ? 'border-violet-500/60 bg-violet-500/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className={`mb-1.5 ${config.role === r.value ? 'text-violet-400' : 'text-white/40'}`}>
                    {r.icon}
                  </div>
                  <div className="font-medium text-sm">{r.label}</div>
                  <div className="text-white/30 text-xs mt-0.5">{r.desc}</div>
                </button>
              ))}
            </div>
          </Section>

          {/* Level */}
          <Section title="Уровень">
            <div className="grid grid-cols-4 gap-2">
              {LEVELS.map(l => (
                <button
                  key={l.value}
                  onClick={() => update({ level: l.value })}
                  className={`py-2.5 rounded-xl border text-sm font-medium transition-all ${
                    config.level === l.value
                      ? l.color
                      : 'border-white/10 bg-white/5 text-white/50 hover:border-white/20'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </Section>

          {/* Questions count + Language */}
          <div className="grid grid-cols-2 gap-4">
            <Section title="Количество вопросов">
              <div className="flex items-center gap-2">
                {[3, 5, 7, 10].map(n => (
                  <button
                    key={n}
                    onClick={() => update({ questionCount: n })}
                    className={`flex-1 py-2 rounded-xl border text-sm font-medium transition-all ${
                      config.questionCount === n
                        ? 'border-violet-500/60 bg-violet-500/10 text-violet-400'
                        : 'border-white/10 bg-white/5 text-white/50 hover:border-white/20'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </Section>
            <Section title="Язык ответов">
              <div className="flex gap-2">
                {[{ value: 'ru', label: '🇷🇺 Русский' }, { value: 'en', label: '🇬🇧 English' }].map(l => (
                  <button
                    key={l.value}
                    onClick={() => update({ language: l.value as 'ru' | 'en' })}
                    className={`flex-1 py-2 rounded-xl border text-sm transition-all ${
                      config.language === l.value
                        ? 'border-violet-500/60 bg-violet-500/10 text-violet-400'
                        : 'border-white/10 bg-white/5 text-white/50 hover:border-white/20'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </Section>
          </div>

          {/* Job Description */}
          <Section title="Описание вакансии (опционально)">
            <textarea
              placeholder="Вставь текст вакансии для более точных вопросов..."
              value={config.jobDescription || ''}
              onChange={e => update({ jobDescription: e.target.value })}
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
            />
          </Section>

          {/* Start Button */}
          <button
            onClick={handleSubmit}
            disabled={!canStart || loading}
            className="w-full py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all
              disabled:opacity-30 disabled:cursor-not-allowed
              bg-violet-600 hover:bg-violet-500 active:scale-[0.99]"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Генерируем вопросы...
              </>
            ) : (
              <>
                Начать интервью
                <ChevronRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-2">{title}</p>
      {children}
    </div>
  )
}
