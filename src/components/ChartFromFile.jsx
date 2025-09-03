import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function ChartFromFile() {
  const [file, setFile] = useState(null);
  const [tables, setTables] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setFile(file);
    setMsg("");
    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://localhost:5000/table/extract-table', {
        method: 'POST',
        body: formData
      });

      const data = await res.json();
      setTables(data.tables || []);
    } catch (err) {
      console.error(err);
      setMsg("Error fetching table data.");
    }

    setLoading(false);
  };

  const renderChart = (table) => {
    const columns = Object.keys(table[0]);
    const numericCols = columns.filter(col =>
      table.every(row => !isNaN(parseFloat(row[col])) || row[col] === "")
    );

    if (numericCols.length === 0) return <p className="text-gray-600">No numeric column found.</p>;

    const col = numericCols[0];
    const labels = table.map((_, i) => `Row ${i + 1}`);
    const values = table.map(row => parseFloat(row[col]) || 0);

    const chartData = {
      labels,
      datasets: [{
        label: col,
        data: values,
        backgroundColor: 'rgba(34,197,94,0.6)',
        borderColor: 'rgba(34,197,94,1)',
        borderWidth: 1
      }]
    };

    return <Bar data={chartData} />;
  };

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-green-700">📊 Chart Renderer from Image/PDF</h2>

      <input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={handleUpload} className="mb-4" />
      {loading && <p>Extracting and rendering...</p>}
      {msg && <p className="text-red-500">{msg}</p>}

      {tables.length > 0 && tables.map((table, i) => (
        <div key={i} className="mb-6">
          <h3 className="font-semibold mb-2">📋 Table {i + 1}</h3>
          {renderChart(table)}
        </div>
      ))}
    </div>
  );
}

export default ChartFromFile;
