import { memo } from "react";

const TOPICS = [
  { value: "MERN", label: "MERN Stack" },
  { value: "DSA", label: "Data Structures & Algorithms" },
  { value: "Frontend", label: "Frontend Development" }
];

function TopicSelector({ topic, onChange }) {
  return (
    <div className="block-gap">
      <label htmlFor="topic" className="block type-title font-semibold text-[#0f172a] mb-4">
        Select Interview Topic
      </label>
      <select
        id="topic"
        value={topic}
        onChange={(event) => onChange(event.target.value)}
        className="w-full px-5 py-4 border border-gray-300 rounded-2xl bg-white text-base font-semibold text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:border-transparent transition-all duration-200"
      >
        {TOPICS.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default memo(TopicSelector);
