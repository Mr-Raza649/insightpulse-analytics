import { useState, useEffect } from 'react';

function App() {
  // 1. States (Memory variables)
  const [datasetName, setDatasetName] = useState('');
  const [numbersInput, setNumbersInput] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://localhost:5001/api';

  // 2. Page load hote hi purani history mangwana
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await fetch(`${API_URL}/history`);
      const data = await response.json();
      setHistory(data);
    } catch (err) {
      console.error('History fetch error:', err);
    }
  };

  // 3. Form submit hone par Backend API ko data bhejna
  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Comma-separated text ko numbers ki list mein badalna
    const parsedNumbers = numbersInput
      .split(',')
      .map((item) => parseFloat(item.trim()))
      .filter((num) => !isNaN(num));

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dataset_name: datasetName || 'Untitled Dataset',
          numbers: parsedNumbers,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Kuch ghalat ho gaya.');
      } else {
        setResult(data);
        setDatasetName('');
        setNumbersInput('');
        fetchHistory(); // Naya record aane par history list refresh karein
      }
    } catch (err) {
      setError('Backend server is unable to connect. Please check is Flask running.');
    } finally {
      setLoading(false);
    }
  };

  // 4. Kisi record ko delete karna
  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/history/${id}`, { method: 'DELETE' });
      fetchHistory();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  // 5. Screen Design (JSX + Tailwind CSS)
  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="bg-indigo-600 text-white p-6 rounded-xl shadow-md">
          <h1 className="text-2xl md:text-3xl font-bold">InsightPulse Analytics</h1>
          <p className="text-indigo-100 text-sm mt-1">
            Automated Statistical Data Profiler & Outlier Detector
          </p>
        </header>

        {/* Input Form Section */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold mb-4">Analyze New Dataset</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Dataset Name
              </label>
              <input
                type="text"
                placeholder="e.g., Karachi Store Daily Sales"
                value={datasetName}
                onChange={(e) => setDatasetName(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Numbers (Comma separated)
              </label>
              <textarea
                rows="3"
                required
                placeholder="e.g., 120, 135, 128, 140, 128, 500"
                value={numbersInput}
                onChange={(e) => setNumbersInput(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-lg transition cursor-pointer"
            >
              {loading ? 'Analyzing...' : 'Calculate Statistics'}
            </button>
          </form>
        </section>

        {/* Results Dashboard Cards */}
        {result && (
          <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="text-lg font-bold text-indigo-700">
                Results: {result.dataset_name}
              </h2>
              <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-medium">
                Total Values: {result.stats.count}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg border">
                <p className="text-xs text-slate-500 uppercase">Mean (Average)</p>
                <p className="text-2xl font-bold text-slate-900">{result.stats.mean}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border">
                <p className="text-xs text-slate-500 uppercase">Median</p>
                <p className="text-2xl font-bold text-slate-900">{result.stats.median}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border">
                <p className="text-xs text-slate-500 uppercase">Mode</p>
                <p className="text-2xl font-bold text-slate-900">
                  {result.stats.mode !== null ? result.stats.mode : 'No Mode'}
                </p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border">
                <p className="text-xs text-slate-500 uppercase">Variance</p>
                <p className="text-2xl font-bold text-slate-900">{result.stats.variance}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border">
                <p className="text-xs text-slate-500 uppercase">Standard Deviation</p>
                <p className="text-2xl font-bold text-slate-900">{result.stats.std}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border">
                <p className="text-xs text-slate-500 uppercase">IQR (Q3 - Q1)</p>
                <p className="text-2xl font-bold text-slate-900">{result.stats.iqr}</p>
              </div>
            </div>

            {/* Outliers Alert Box */}
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm font-semibold text-amber-900">
                Detected Outliers (IQR Method):{' '}
                <span className="font-normal">
                  {result.stats.outliers.length > 0
                    ? result.stats.outliers.join(', ')
                    : 'No Outlier (Data is cleaned)'}
                </span>
              </p>
            </div>
          </section>
        )}

        {/* History Table Section */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold mb-4">Saved Analysis History</h2>
          {history.length === 0 ? (
            <p className="text-sm text-slate-500">Abhi koi history save nahi hui.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b bg-slate-50 text-slate-600">
                    <th className="p-3">Dataset</th>
                    <th className="p-3">Mean</th>
                    <th className="p-3">Median</th>
                    <th className="p-3">SD</th>
                    <th className="p-3">IQR</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-slate-50">
                      <td className="p-3 font-medium">{item.dataset_name}</td>
                      <td className="p-3">{item.mean}</td>
                      <td className="p-3">{item.median}</td>
                      <td className="p-3">{item.std}</td>
                      <td className="p-3">{item.iqr}</td>
                      <td className="p-3 text-slate-500">{item.created_at}</td>
                      <td className="p-3">
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:underline font-medium cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

export default App;
