import { memo } from "react";

function FeedbackPanel({
  feedback,
  score,
  previousScore,
  scoreDelta,
  strengths,
  weaknesses,
  improvement,
  modelAnswer
}) {
  const scoreValue = typeof score === "number" ? Math.max(0, Math.min(10, score)) : null;
  const ringCircumference = 2 * Math.PI * 44;
  const ringTargetOffset =
    scoreValue === null ? ringCircumference : ringCircumference - (scoreValue / 10) * ringCircumference;

  if (!feedback) {
    return null;
  }

  return (
    <div className="space-y-6 panel">
      <div className="bg-gradient-to-r from-cyan-50 to-white border border-cyan-100 rounded-2xl p-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {score !== null && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <div>
                <p className="type-caption font-semibold text-gray-600 mb-2">Final Score</p>
                <div className="score-ring" aria-label={`Final score ${scoreValue}/10`}>
                  <svg className="score-ring-svg" viewBox="0 0 120 120" role="presentation">
                    <circle className="score-ring-track" cx="60" cy="60" r="44" />
                    <circle
                      key={`score-ring-${scoreValue}`}
                      className="score-ring-progress"
                      cx="60"
                      cy="60"
                      r="44"
                      style={{
                        "--ring-full": ringCircumference,
                        "--ring-target": ringTargetOffset,
                        strokeDasharray: ringCircumference,
                        strokeDashoffset: ringTargetOffset
                      }}
                    />
                  </svg>
                  <p className="score-ring-value text-cyan-600">{scoreValue}/10</p>
                </div>
              </div>
            </div>
          )}
          {scoreDelta !== null && previousScore !== null && (
            <div className="pt-4 sm:pt-0">
              <p className="type-caption font-semibold text-gray-600 mb-2">Retry Result</p>
              <p
                key={`score-delta-${scoreDelta}`}
                className={`text-3xl font-bold ${scoreDelta >= 0 ? "text-emerald-700" : "text-red-700"}`}
              >
                {scoreDelta >= 0 ? "➕" : "➖"} {Math.abs(scoreDelta)}
              </p>
              <p className="type-caption text-gray-600 mt-1">Previous: {previousScore}/10</p>
            </div>
          )}
        </div>
      </div>

      {(strengths.length > 0 || weaknesses.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {strengths.length > 0 && (
            <div>
              <h3 className="type-title font-bold text-[#0f172a] mb-4 flex items-center gap-2 text-lg">
                <span className="text-2xl">✅</span> Strengths
              </h3>
              <ul className="space-y-3">
                {strengths.map((item, index) => (
                  <li
                    key={`strength-${index}`}
                    className="flex gap-3 text-gray-800 bg-emerald-50 border border-emerald-200 rounded-xl p-4"
                  >
                    <span className="text-emerald-600 font-bold text-lg flex-shrink-0">✓</span>
                    <span className="type-body">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {weaknesses.length > 0 && (
            <div>
              <h3 className="type-title font-bold text-[#0f172a] mb-4 flex items-center gap-2 text-lg">
                <span className="text-2xl">❌</span> Weaknesses
              </h3>
              <ul className="space-y-3">
                {weaknesses.map((item, index) => (
                  <li
                    key={`weakness-${index}`}
                    className="flex gap-3 text-gray-800 bg-red-50 border border-red-200 rounded-xl p-4"
                  >
                    <span className="text-red-600 font-bold text-lg flex-shrink-0">✕</span>
                    <span className="type-body">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {improvement && (
        <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-6">
          <h3 className="type-title font-bold text-[#0f172a] mb-3 flex items-center gap-2">
            <span className="text-2xl">💡</span> Improvement Suggestion
          </h3>
          <p className="type-body text-gray-800 leading-relaxed">{improvement}</p>
        </div>
      )}

      {modelAnswer && (
        <details className="bg-white border border-gray-200 rounded-2xl p-6 group">
          <summary className="cursor-pointer type-title font-bold text-[#0f172a] group-open:text-cyan-600 transition-colors">
            📝 Ideal Answer (Click to Expand)
          </summary>
          <p className="type-body text-gray-800 whitespace-pre-wrap mt-4 leading-relaxed">{modelAnswer}</p>
        </details>
      )}

      <div className="border-t border-gray-200 pt-8">
        <h3 className="type-title font-bold text-[#0f172a] mb-4 flex items-center gap-2">
          <span className="text-2xl">📋</span> Detailed Feedback
        </h3>
        <p className="type-body text-gray-800 whitespace-pre-wrap bg-gray-50 p-6 rounded-2xl leading-relaxed border border-gray-200">
          {feedback}
        </p>
      </div>
    </div>
  );
}

export default memo(FeedbackPanel);
