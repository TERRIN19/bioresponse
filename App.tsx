import React, { useState } from "react";
import ResultsTable from "./components/ResultsTable";
import { PredictionRow, BackendResponse } from "./types";

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PredictionRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // -----------------------------
  // FILE CHANGE HANDLER
  // -----------------------------
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    setError(null);
    setResults([]);
    setSuccess(false);
  };

  // -----------------------------
  // MAIN API CALL
  // -----------------------------
  const handlePrediction = async () => {
    if (!file) {
      setError("Please upload a CSV file.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("file", file);

      console.log("📤 Sending file to backend:", file.name);

      const response = await fetch(
        "https://mlproject-1-j2un.onrender.com/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      console.log("📥 Backend status:", response.status);

      if (!response.ok) {
        throw new Error(`Backend error ${response.status}`);
      }

      const data: BackendResponse = await response.json();
      console.log("📦 Backend JSON received:", data);

      if (!Array.isArray(data.probabilities) || !Array.isArray(data.predictions)) {
        throw new Error("Backend sent an invalid format.");
      }

      // Build table rows
      const formatted: PredictionRow[] = data.probabilities.map(
        (prob, idx) => ({
          index: idx + 1,
          probability: prob,
          prediction: data.predictions[idx],
        })
      );

      console.log("📊 Final formatted table rows:", formatted);

      setResults(formatted);
      setSuccess(true);
    } catch (err: any) {
      console.error("❌ ERROR:", err);
      setError(err.message || "Prediction failed.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-8">
      <h1 className="text-4xl font-bold text-center mb-6">
        BioResponse Classifier
      </h1>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="bg-red-100 p-3 text-red-700 border border-red-400 rounded mb-4">
          ❌ {error}
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="bg-green-100 p-3 text-green-700 border border-green-400 rounded mb-4">
          ✅ Predictions generated successfully!
        </div>
      )}

      {/* FILE UPLOAD PANEL */}
      <div className="max-w-xl mx-auto bg-white shadow rounded p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Upload CSV file</h2>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="w-full mb-3"
        />

        {file && (
          <p className="text-sm text-gray-600">Selected: {file.name}</p>
        )}
      </div>

      {/* RUN BUTTON */}
      <div className="text-center mb-6">
        <button
          onClick={handlePrediction}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-500
          text-white px-8 py-3 rounded shadow text-lg"
        >
          {loading ? "Processing..." : "Run Predictions"}
        </button>
      </div>

      {/* RESULTS TABLE */}
      {results.length > 0 && (
        <div className="max-w-3xl mx-auto">
          <ResultsTable data={results} />
        </div>
      )}
    </div>
  );
};

export default App;

