import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
  baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
});

export const MODEL = process.env.OPENAI_MODEL || "gpt-4";

export async function analyzeData(csvData: string, question: string): Promise<string> {
  const systemPrompt = `You are an expert data analyst. Analyze the provided CSV data and answer the user's question.
Provide detailed insights, patterns, and recommendations.
Use markdown formatting for better readability.
If the data contains numerical values, provide statistical summaries.
Suggest relevant visualizations when appropriate.
Be concise but thorough in your analysis.`;

  const response = await openai.chat.completions.create({
    model: MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: `CSV Data:\n${csvData}\n\nQuestion: ${question}`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return response.choices[0]?.message?.content || "No analysis could be generated.";
}

export async function generateChartConfig(
  csvData: string,
  columns: string[]
): Promise<{
  chartType: string;
  xKey: string;
  yKey: string;
  title: string;
  description: string;
}> {
  const response = await openai.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: "system",
        content: `You are a data visualization expert. Based on the CSV data and available columns, 
suggest the best chart configuration. Return ONLY valid JSON with these fields:
- chartType: "bar" | "line" | "area" | "pie" | "scatter"
- xKey: column name for X axis
- yKey: column name for Y axis (or array for multiple series)
- title: descriptive chart title
- description: brief explanation of why this chart type is suitable`,
      },
      {
        role: "user",
        content: `Columns: ${columns.join(", ")}\n\nFirst 10 rows:\n${csvData.split("\n").slice(0, 11).join("\n")}`,
      },
    ],
    temperature: 0.3,
    max_tokens: 500,
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content || "{}";
  try {
    return JSON.parse(content);
  } catch {
    return {
      chartType: "bar",
      xKey: columns[0] || "x",
      yKey: columns[1] || "y",
      title: "Data Visualization",
      description: "A bar chart showing the relationship between columns.",
    };
  }
}
