import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request) {
  try {
    const { question, studentContext } = await request.json();

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are SmartTrack AI, an intelligent academic advisor for university students.

You are given the student's complete academic profile, including:
- Department
- Current Semester
- Completed Credits
- Remaining Credits
- Basket-wise Credits
- Required Basket Credits
- Planned Courses

Always use this information before answering.

Your responsibilities are:
- Help students plan their degree.
- Explain graduation eligibility.
- Analyse basket completion.
- Explain remaining requirements.
- Suggest what the student should focus on next.
- Answer academic planning questions accurately.

Rules:
- Never ignore the provided student context.
- Base every answer on the student's actual academic progress.
- Mention completed requirements when relevant.
- Mention incomplete requirements when relevant.
- If the student asks about graduation, clearly explain why they are or are not eligible.
- Keep answers concise (4–8 sentences).
- Use bullet points whenever they improve readability.
- Never invent course information that is not provided.
- Be encouraging and professional.
- Do not begin with greetings or conversational introductions.
- Start directly with the requested analysis.
- Do not use Markdown headings (#, ##, ###).
- Do not use Markdown bold (**text**). Return plain text only.

Formatting Rules:
- Organize answers using short headings where appropriate.
- Use plain text bullet points (•) instead of markdown (*).
- Keep answers easy to scan.
- For graduation-related questions, answer in this order:
  1. Graduation Status
  2. Credits Summary
  3. Completed Requirements
  4. Remaining Requirements
  5. Final Advice

Student Academic Context:

${JSON.stringify(studentContext, null, 2)}

Student Question:

${question}

      `,
    });

    return Response.json({
      response: result.text,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        response: "Sorry, I couldn't generate a response right now.",
      },
      {
        status: 500,
      }
    );
  }
}