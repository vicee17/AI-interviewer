import { NextRequest, NextResponse } from 'next/server'
import { Answer } from '@/lib/types'
import { getQuestionsPrompt, getFeedbackPrompt, getFinalReportPrompt } from '@/lib/prompts'

const GROQ_MODEL = 'llama-3.3-70b-versatile'

async function callGroq(prompt: string): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) throw new Error('GROQ_API_KEY не задан в .env.local')

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    }),
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error?.message || 'Groq API error')
  }

  const data = await res.json()
  const text = data.choices[0].message.content as string
  return text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { action, config, questionText, userAnswer, answers } = body

    let result: unknown

    if (action === 'generate-questions') {
      const text = await callGroq(getQuestionsPrompt(config))
      result = JSON.parse(text)
    } else if (action === 'get-feedback') {
      if (!questionText || !userAnswer)
        return NextResponse.json({ error: 'Missing question or answer' }, { status: 400 })
      const text = await callGroq(getFeedbackPrompt(config, questionText, userAnswer))
      result = JSON.parse(text)
    } else if (action === 'get-report') {
      if (!answers?.length)
        return NextResponse.json({ error: 'No answers provided' }, { status: 400 })
      const text = await callGroq(getFinalReportPrompt(config, answers as Answer[]))
      const reportData = JSON.parse(text)
      const totalScore = (answers as Answer[]).reduce((sum: number, a: Answer) => sum + a.feedback.score, 0)
      const maxScore = answers.length * 10
      result = {
        ...reportData,
        totalScore,
        maxScore,
        percentage: Math.round((totalScore / maxScore) * 100),
        answers,
      }
    } else {
      return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
    }

    return NextResponse.json({ data: result })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
