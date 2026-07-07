"use client";

import { useState } from "react";
import Header from "@/components/Header";
import InputForm from "@/components/InputForm";
import ResultCard from "@/components/ResultCard";

export default function Home() {
  const [pdfUrl, setPdfUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<any>(null);

  const handleAnalyze = () => {
    alert("Backend will be connected in the next step.");
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-5">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-3xl">

        <Header
          title="PDF Analyzer"
          subtitle="Analyze any publicly accessible PDF using AI"
        />

        <InputForm
          pdfUrl={pdfUrl}
          setPdfUrl={setPdfUrl}
          handleAnalyze={handleAnalyze}
          loading={loading}
        />

        <ResultCard result={result} />

      </div>

    </main>
  );
}