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
    <div className="space-y-4">

      <input
        type="url"
        placeholder="https://example.com/document.pdf"
        value={pdfUrl}
        onChange={(e) => setPdfUrl(e.target.value)}
        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={handleAnalyze}
        disabled={loading || !pdfUrl.trim()}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
      >
        {loading ? "Analyzing PDF..." : "Analyze PDF"}
      </button>

    </div>
  );
}