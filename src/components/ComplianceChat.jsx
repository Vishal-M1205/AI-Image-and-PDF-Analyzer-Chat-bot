// src/components/ComplianceChat.jsx
import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

function ComplianceChat({ file, rules, findings }) {
  const genAI = new GoogleGenerativeAI("AIzaSyCcJ4GHHnfxHuoV78dk2E8bl3Xl4-39zRU"); // replace with yours
  const model = genAI.getGenerativeModel({ model: 'models/gemini-1.5-flash' });

  const [question, setQuestion] = useState('');
  const [chat, setChat] = useState([]);

  const askBot = async () => {
    if (!question.trim()) return;

    const history = [...chat, { user: question }];
    setChat(history);
    setQuestion('');

    // ✅ Validate the file structure
    if (!file?.file || !file?.type) {
      setChat([...history, { bot: '❌ File is missing or invalid. Please re-upload.' }]);
      return;
    }

    try {
      console.log("📂 File type:", file.type);
      console.log("📂 Base64 preview:", file.file.slice(0, 50));
      console.log("📚 Rules count:", rules.length);
      console.log("🛠️ Findings count:", findings.length);

      const result = await model.generateContent([
        {
          inlineData: {
            data: file.file,
            mimeType: file.type,
          },
        },
        `
You are a helpful AI compliance assistant. Use the uploaded document along with these findings and rules to answer user questions.

== Gaps Detected ==
${findings.map(f => `- ${f.standard} ${f.article}: ${f.requirement} → Fix: ${f.recommendation}`).join('\n')}

== Compliance Rules ==
${rules.map(r => `- [${r.standard} ${r.article}]: ${r.requirement}`).join('\n')}

User asked: "${question}"

Reply clearly using only the context above. No markdown, HTML, or unnecessary formatting.
        `
      ]);

      const responseText = result.response.text();
      console.log("✅ Gemini response:", responseText);

      setChat([...history, { bot: responseText }]);
    } catch (err) {
      console.error("❌ Gemini API Error:", err);
      setChat([...history, { bot: '❌ Error fetching response from Gemini. Check console for details.' }]);
    }
  };

 return (
  <div className="mt-6 p-6 bg-white rounded-2xl shadow-lg border border-blue-100">
    <h3 className="font-bold text-xl text-blue-800 mb-4 flex items-center gap-2">
      💬 Chat with Compliance Advisor
    </h3>

    <div className="h-64 overflow-y-auto bg-blue-50 p-4 rounded-xl border border-blue-200 mb-4">
      {chat.length === 0 ? (
        <p className="text-blue-400 italic">Ask a question to get started...</p>
      ) : (
        chat.map((entry, i) => (
          <div key={i} className="mb-4">
            {entry.user && (
              <p className="text-gray-800">
                <span className="font-semibold text-blue-600">You:</span> {entry.user}
              </p>
            )}
            {entry.bot && (
              <p className="mt-1 text-gray-800">
                <span className="font-semibold text-indigo-700">Bot:</span> {entry.bot}
              </p>
            )}
          </div>
        ))
      )}
    </div>

    <div className="flex">
      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="flex-1 border border-blue-300 focus:ring-2 focus:ring-blue-400 focus:outline-none p-3 rounded-l-xl"
        placeholder="Ask about compliance issues..."
      />
      <button
        onClick={askBot}
        className="bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold px-6 rounded-r-xl chat-button ml-3"
      >
        Send
      </button>
    </div>
  </div>
);
}
export default ComplianceChat;
