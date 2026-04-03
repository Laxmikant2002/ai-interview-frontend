import { memo } from "react";

function AnswerInput({ answer, onChange }) {
  return (
    <div className="block-gap">
      <label htmlFor="answer" className="block type-title font-semibold text-[#0f172a] mb-4">
        Your Answer
      </label>
      <textarea
        id="answer"
        rows="8"
        value={answer}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Type your detailed answer here. Think about edge cases, complexity, and best practices..."
        className="w-full min-h-[280px] px-5 py-4 border border-gray-300 rounded-2xl bg-white text-base font-medium text-[#0f172a] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:border-transparent shadow-sm transition-all duration-200 resize-none"
      />
    </div>
  );
}

export default memo(AnswerInput);
