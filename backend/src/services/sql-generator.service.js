import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateSqlFromQuestion({
  question,
  schema,
  history = [],
}) {
  const prompt = `
You are a PostgreSQL analytics assistant.

Database schema:
${schema}

Conversation history:
${history.map((h) => `${h.role}: ${h.content}`).join("\n")}

User question:
${question}

Generate a PostgreSQL SELECT query.

Rules:
- Only SELECT queries
- Use correct column names
- Use LIMIT when appropriate
- Return STRICT JSON in this format:

{
 "sql": "...",
 "chartType": "bar | line | pie | table",
 "explanation": "..."
}

Chart rules:
- If comparing categories → bar chart
- If time series → line chart
- If distribution → pie chart
- If not suitable → table
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
  });

  let content = response.choices[0].message.content.trim();

  // Remove markdown if model wraps JSON in ```
  content = content.replace(/```json/g, "").replace(/```/g, "").trim();

  let parsed;

  try {
    parsed = JSON.parse(content);
  } catch (err) {
    throw new Error("Failed to parse AI response: " + content);
  }

  return {
    sql: parsed.sql,
    explanation: parsed.explanation,
    chartType: parsed.chartType || "table",
  };
}