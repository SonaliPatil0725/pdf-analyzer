interface InputFormProps {
  pdfUrl: string;
  setPdfUrl: (value: string) => void;
  handleAnalyze: () => void;
  loading: boolean;
}

export default function InputForm({
  pdfUrl,
  setPdfUrl,
  handleAnalyze,
  loading,
}: InputFormProps) {
  return (
    <div>

      <input
        type="text"
        placeholder="Paste PDF URL here..."
        value={pdfUrl}
        onChange={(e) => setPdfUrl(e.target.value)}
        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? "Analyzing..." : "Analyze PDF"}
      </button>

    </div>
  );
}