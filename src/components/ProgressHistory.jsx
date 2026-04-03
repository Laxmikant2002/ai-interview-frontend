import { memo } from "react";

function ProgressHistory({ attempts, loadingAttempts, averageScore }) {
  return (
    <div className="panel panel-progress max-h-[70vh] overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="type-title font-bold text-[#0f172a] text-xl">
          📊 Progress
        </h2>
        {averageScore !== null && (
          <span className="type-body font-bold text-cyan-700 bg-cyan-50 border border-cyan-100 px-4 py-2 rounded-full">
            Avg: {averageScore}/10
          </span>
        )}
      </div>

      {loadingAttempts ? (
        <p className="type-body text-gray-600">Loading attempt history...</p>
      ) : attempts.length === 0 ? (
        <p className="type-body text-gray-600">
          No attempts yet. Complete an evaluation to build your progress.
        </p>
      ) : (
        <div className="space-y-4">
          {attempts.map((attempt) => (
            <div
              key={attempt._id || `${attempt.question}-${attempt.createdAt}`}
              className="border border-gray-200 rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <p className="type-body font-semibold text-gray-800 flex-1">{attempt.question}</p>
                <span className="type-body font-bold text-[#0f172a] bg-cyan-50 px-3 py-1 rounded-lg">
                  {typeof attempt.score === "number" ? `${attempt.score}/10` : "N/A"}
                </span>
              </div>
              <p className="type-caption text-gray-500">
                {attempt.createdAt ? new Date(attempt.createdAt).toLocaleString() : "Recently"}
              </p>
              {attempt.improvement && (
                <p className="type-body text-gray-700 mt-3 text-sm">
                  <span className="font-semibold">💡 Focus:</span> {attempt.improvement}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default memo(ProgressHistory);
