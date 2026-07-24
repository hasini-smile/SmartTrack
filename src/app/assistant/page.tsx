"use client";

import { useState } from "react";
import { buildStudentContext } from "@/utils/studentContext";

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");

  const askAssistant = async () => {
    if (question.trim() === "") return;

    setResponse("Thinking...");

    const studentContext = buildStudentContext();

    console.log(studentContext);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          studentContext,
        }),
      });

      const data = await res.json();

      setResponse(data.response);
    } catch (error) {
      console.error(error);
      setResponse("Failed to contact Gemini.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="mb-8 text-4xl font-bold text-black">
        SmartTrack AI Assistant
      </h1>

      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something like: Can I graduate in 4 years?"
          className="h-40 w-full rounded-lg border border-slate-300 p-4 text-lg text-black"
        />

        <button
          onClick={askAssistant}
          className="mt-6 rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white hover:bg-blue-700"
        >
          Ask AI
        </button>

        {response && (
          <div className="mt-8 rounded-xl bg-slate-100 p-6">
            <h2 className="text-xl font-bold text-black">
              AI Response
            </h2>

            <div className="mt-3 whitespace-pre-wrap text-lg text-slate-700">
              {response}
            </div>
            
          </div>
        )}
      </div>
    </main>
  );
}