// src/components/ComplianceAnalyzer.jsx
import React from 'react';
import ComplianceChat from './ComplianceChat';
import { Buffer } from 'buffer';

function ComplianceAnalyzer({ state, setState }) {
  const { file, results, loading, msg, docText, rules } = state;

  // Setters
  const setFile = (file) => setState(prev => ({ ...prev, file }));
  const setResults = (results) => setState(prev => ({ ...prev, results }));
  const setLoading = (loading) => setState(prev => ({ ...prev, loading }));
  const setMsg = (msg) => setState(prev => ({ ...prev, msg }));
  const setDocText = (text) => setState(prev => ({ ...prev, docText: text }));
  const setRules = (rules) => setState(prev => ({ ...prev, rules }));

  const handleFileUpload = async (event) => {
    const uploaded = event.target.files[0];
    if (!uploaded) return;

    const arrayBuffer = await uploaded.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    const fileObj = {
      raw: uploaded,
      file: base64,
      type: uploaded.type,
      name: uploaded.name,
      imageUrl: uploaded.type.includes("pdf")
        ? "/document-icon.png"
        : URL.createObjectURL(uploaded),
    };

    setFile(fileObj);
  };

  const handleAnalyze = async () => {
    if (!file?.raw) {
      setMsg("Please upload a valid file.");
      return;
    }

    setLoading(true);
    setMsg("");

    const formData = new FormData();
    formData.append("file", file.raw);

    try {
      const res = await fetch("http://localhost:5000/compliance/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResults(data.results || []);
      setDocText(data.text || "");
      await fetchRules();
    } catch (err) {
      console.error(err);
      setMsg("Error analyzing file.");
    }

    setLoading(false);
  };

  const fetchRules = async () => {
    try {
      const res = await fetch("http://localhost:5000/compliance/rules");
      const data = await res.json();
      setRules(data);
    } catch (err) {
      console.error("Error fetching rules", err);
    }
  };

  return (
    <div className="p-10 bg-white w-fit h-auto m-auto rounded-xl shadow-blue-200 shadow-xl">
      <h2 className="text-2xl font-bold mb-6">📄 Compliance Gap Analyzer</h2>

      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileUpload}
        className="mb-4"
      />

      <button
        onClick={handleAnalyze}
        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 ml-3 chat-button"
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze Document"}
      </button>

      {msg && <p className="mt-4 text-red-500">{msg}</p>}

      {results.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <img src={file.imageUrl} className='m-auto imgsize' alt="Preview Image" />
          <h3 className="text-xl font-semibold mb-4 text-blue-800">🔍 Gaps Found:</h3>
          <table className="min-w-full text-sm text-left text-gray-700 border border-blue-200 shadow-md rounded-xl overflow-hidden">
            <thead className="text-xs text-white uppercase bg-blue-500">
              <tr>
                <th className="px-6 py-3">Standard</th>
                <th className="px-6 py-3">Article</th>
                <th className="px-6 py-3">Requirement</th>
                <th className="px-6 py-3">Recommendation</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-blue-100">
              {results.map((item, idx) => (
                <tr key={idx} className="hover:bg-blue-50 transition duration-150 ease-in-out">
                  <td className="px-6 py-4 font-medium text-blue-900">{item.standard}</td>
                  <td className="px-6 py-4 text-blue-800">{item.article}</td>
                  <td className="px-6 py-4">{item.requirement}</td>
                  <td className="px-6 py-4 text-blue-700">{item.recommendation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {file && rules.length > 0 && results.length > 0 && (
        <ComplianceChat
          file={file}
          rules={rules}
          findings={results}
        />
      )}
    </div>
  );
}

export default ComplianceAnalyzer;
