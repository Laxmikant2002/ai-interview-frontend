import { memo } from "react";

function QuestionCard({ question, questionSource, questionDifficulty }) {
  if (!question) {
    return null;
  }

  return (
    <div className="panel panel-question shadow-sm hover:shadow-md transition-all duration-200 rounded-2xl p-6 sm:p-8">
      <h2 className="type-title font-bold text-[#0f172a] mb-4 flex items-center gap-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 text-base font-bold">
          ?
        </span>
        Interview Question
      </h2>
      <div className="mb-5 flex flex-wrap gap-3 text-xs font-semibold">
        <span className="bg-cyan-50 border border-cyan-100 text-cyan-700 px-3 py-1.5 rounded-full">
          Source: {questionSource || "AI"}
        </span>
        <span className="bg-gray-50 border border-gray-200 text-gray-700 px-3 py-1.5 rounded-full">
          Difficulty: {questionDifficulty || "Medium"}
        </span>
      </div>
      <p className="type-body text-gray-800 leading-relaxed">{question}</p>
    </div>
  );
}

export default memo(QuestionCard);
