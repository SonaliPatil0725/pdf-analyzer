import { AnalysisResult } from "@/types/analysis";

interface ResultCardProps {
  result: AnalysisResult | null;
}

export default function ResultCard({ result }: ResultCardProps) {
  if (!result) return null;

  return (
    <div className="mt-8 bg-white shadow-lg rounded-xl p-6 border">
      <h2 className="text-2xl font-bold text-center mb-6">
        📄 Analysis Result
      </h2>

      <div className="space-y-6">

        <div>
          <h3 className="font-semibold text-blue-600">
            Document Type
          </h3>
          <p className="mt-1">{result.documentType}</p>
        </div>

        <hr />

        <div>
          <h3 className="font-semibold text-blue-600">
            Title
          </h3>
          <p className="mt-1">{result.title}</p>
        </div>

        <hr />

        <div>
          <h3 className="font-semibold text-blue-600">
            Authors
          </h3>
          <p className="mt-1">{result.authors}</p>
        </div>

        <hr />

        <div>
          <h3 className="font-semibold text-blue-600">
            Summary
          </h3>
          <p className="mt-1 leading-7">
            {result.summary}
          </p>
        </div>

        <hr />

        <div>
          <h3 className="font-semibold text-blue-600">
            Key Takeaway
          </h3>
          <p className="mt-1 leading-7">
            {result.keyTakeaway}
          </p>
        </div>

      </div>
    </div>
  );
}