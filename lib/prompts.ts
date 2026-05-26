import { InterviewConfig, Feedback, FinalReport, Answer } from './types'

export function getQuestionsPrompt(config: InterviewConfig): string {
  const lang = config.language === 'ru' ? 'Russian' : 'English'
  return `You are a senior technical interviewer at a top tech company.

Generate exactly ${config.questionCount} technical interview questions for a ${config.level} ${config.role} developer position.

${config.jobDescription ? `Job Description:\n${config.jobDescription}\n` : ''}

Requirements:
- Questions must be specifically tailored to the ${config.level} level and ${config.role} role
- Mix different categories: technical concepts, problem-solving, system design, best practices
- For junior: focus on fundamentals and basics
- For middle: focus on practical experience and patterns
- For senior: focus on architecture, trade-offs, leadership
- For lead: focus on strategy, team management, technical vision

Respond ONLY with a valid JSON array, no markdown, no explanation:
[
  {
    "id": 1,
    "text": "question text in ${lang}",
    "category": "category name in ${lang}"
  }
]`
}

export function getFeedbackPrompt(
  config: InterviewConfig,
  questionText: string,
  userAnswer: string
): string {
  const lang = config.language === 'ru' ? 'Russian' : 'English'
  return `You are a senior technical interviewer evaluating a candidate for a ${config.level} ${config.role} position.

Question: "${questionText}"

Candidate's answer: "${userAnswer}"

${config.jobDescription ? `Context - Job Description:\n${config.jobDescription}\n` : ''}

Evaluate the answer considering the ${config.level} level expectations. Be honest but constructive.

Respond ONLY with a valid JSON object in ${lang}, no markdown:
{
  "score": <number 1-10>,
  "strengths": [<2-3 specific things done well>],
  "improvements": [<2-3 specific things to improve>],
  "idealAnswer": "<comprehensive ideal answer for ${config.level} level>",
  "tip": "<one practical actionable tip>"
}`
}

export function getFinalReportPrompt(
  config: InterviewConfig,
  answers: Answer[]
): string {
  const lang = config.language === 'ru' ? 'Russian' : 'English'
  const avgScore = answers.reduce((sum, a) => sum + a.feedback.score, 0) / answers.length
  const summaryData = answers.map(a => ({
    question: a.questionText,
    score: a.feedback.score,
    improvements: a.feedback.improvements,
  }))

  return `You are a senior technical interviewer writing a final interview report.

Position: ${config.level} ${config.role}
Average score: ${avgScore.toFixed(1)}/10
Total questions: ${answers.length}

Interview results:
${JSON.stringify(summaryData, null, 2)}

Write a comprehensive final report in ${lang}.

Respond ONLY with a valid JSON object, no markdown:
{
  "summary": "<3-4 sentence overall assessment>",
  "topStrengths": [<top 3 strengths across all answers>],
  "topWeaknesses": [<top 3 areas to improve>],
  "recommendation": "<hiring recommendation: Strong Hire / Hire / Maybe / No Hire, with brief explanation>"
}`
}
