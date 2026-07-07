interface Result {
  documentType: string;
  title: string;
  authors: string;
  summary: string;
  keyTakeaway: string;
}

interface ResultCardProps {
  result: Result | null;
}

export default function ResultCard({
  result,
}: ResultCardProps) {

  if (!result) return null;

  return (

    <div className="mt-8 bg-gray-50 rounded-lg shadow p-6">

      <h2 className="text-2xl font-bold mb-4">
        Analysis Result
      </h2>

      <div className="space-y-4">

        <div>
          <strong>Document Type:</strong>
          <p>{result.documentType}</p>
        </div>

        <div>
          <strong>Title:</strong>
          <p>{result.title}</p>
        </div>

        <div>
          <strong>Authors:</strong>
          <p>{result.authors}</p>
        </div>

        <div>
          <strong>Summary:</strong>
          <p>{result.summary}</p>
        </div>

        <div>
          <strong>Key Takeaway:</strong>
          <p>{result.keyTakeaway}</p>
        </div>

      </div>

    </div>
  );
}