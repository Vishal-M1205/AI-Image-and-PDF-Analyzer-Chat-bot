// src/components/AddComplianceRule.jsx
import React, { useState, useEffect } from 'react';

function AddComplianceRule() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [rules, setRules] = useState([]);

  const fetchRules = async () => {
    try {
      const res = await fetch("http://localhost:5000/compliance/rules");
      const data = await res.json();
      setRules(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage('');
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/compliance/upload-rules", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setMessage(data.message || data.error);
      fetchRules(); // Refresh the table
    } catch (error) {
      console.error(error);
      setMessage("Failed to upload the file.");
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this rule?");
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:5000/compliance/rules/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      setMessage(data.message || data.error);
      fetchRules();
    } catch (error) {
      console.error(error);
      setMessage("Failed to delete rule.");
    }
  };

  useEffect(() => {
    fetchRules();
  }, []);

  return (
    <div className="p-10 bg-white rounded-xl shadow-blue-200 shadow-xl max-w-6xl">
      <h2 className="text-2xl font-bold mb-6">📁 Upload Compliance Rules (CSV)</h2>

      <input
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="mb-4"
      />

      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 ml-3 chat-button"
      >
        Upload CSV
      </button>

      {message && <p className="mt-4 text-gray-700">{message}</p>}

      <h3 className="text-xl font-semibold mt-8 mb-2">📋 Existing Compliance Rules</h3>
      {rules.length > 0 ? (
       <div className="overflow-x-auto mt-4">
  <table className="min-w-full text-sm text-left text-gray-700 border border-blue-200 shadow-md rounded-xl overflow-hidden">
    <thead className="text-xs text-white uppercase bg-blue-600">
      <tr>
        <th className="px-6 py-3">Standard</th>
        <th className="px-6 py-3">Article</th>
        <th className="px-6 py-3">Requirement</th>
        <th className="px-6 py-3">Keywords</th>
        <th className="px-6 py-3">Recommendation</th>
        <th className="px-6 py-3">Action</th>
      </tr>
    </thead>
    <tbody className="bg-white divide-y divide-blue-100">
      {rules.map((rule) => (
        <tr key={rule.id} className="hover:bg-blue-50 transition duration-150">
          <td className="px-6 py-4 font-medium text-blue-900">{rule.standard}</td>
          <td className="px-6 py-4 text-blue-800">{rule.article}</td>
          <td className="px-6 py-4">{rule.requirement}</td>
          <td className="px-6 py-4">{rule.keywords}</td>
          <td className="px-6 py-4 text-blue-700">{rule.recommendation}</td>
          <td className="px-6 py-4">
            <button
              onClick={() => handleDelete(rule.id)}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold text-xs px-4 py-2 rounded"
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      ) : (
        <p className="text-gray-500 mt-2">No rules uploaded yet.</p>
      )}
    </div>
  );
}

export default AddComplianceRule;
