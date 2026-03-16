const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-20250514'

async function callClaude(prompt, maxTokens = 1000) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, messages: [{ role: 'user', content: prompt }] })
  })
  const data = await res.json()
  const text = data.content?.map(c => c.text || '').join('')
  return text.replace(/```json|```/g, '').trim()
}

export async function suggestFutureTasksAndSkills({ roleTitle, horizon, aiContext, todayTasks, todaySkills }) {
  const prompt = `You are an expert in workforce planning and AI adoption. A leader is mapping how the role of "${roleTitle}" will evolve over ${horizon}.

Current tasks: ${todayTasks.join(', ') || 'not specified'}
Current skills: ${todaySkills.join(', ') || 'not specified'}
AI context for this org: ${aiContext || 'not specified'}

Respond ONLY with a JSON object, no markdown, no preamble:
{"futureTasks":["task1","task2","task3","task4","task5"],"futureSkills":["skill1","skill2","skill3","skill4","skill5"]}

Future tasks should reflect realistic changes given AI. Keep each item short (5 words max).`
  const text = await callClaude(prompt)
  return JSON.parse(text)
}

export async function suggestDepthProfile({ roleTitle, horizon, aiContext, futureTasks, skillAreas }) {
  const areasList = skillAreas.map(a => `${a.id}: ${a.label} — ${a.desc}`).join('\n')
  const prompt = `You are an expert in AI workforce planning. A leader needs to understand the AI technical depth required for the role: "${roleTitle}".

Planning horizon: ${horizon}
AI context: ${aiContext || 'not specified'}
Future tasks for this role: ${futureTasks.join(', ') || 'not specified'}

Depth levels:
- Aware: knows it exists, can have informed conversations
- Fluent: understands concepts well, uses tools confidently day-to-day
- Practitioner: applies independently, designs solutions, coaches others
- Builder: builds, configures, and extends AI systems technically
- Not needed: not required for this role

For each skill area, provide the depth level and whether it's "required" or "nice-to-have".

Skill areas:
${areasList}

Respond ONLY with a JSON object using the area IDs as keys, no markdown:
{"prompt":{"level":"Fluent","priority":"required"},"eval":{"level":"Practitioner","priority":"required"},...}`
  const text = await callClaude(prompt, 800)
  return JSON.parse(text)
}
