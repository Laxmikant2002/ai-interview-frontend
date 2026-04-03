import ToastContainer from "../components/ToastContainer";
import TopicSelector from "../components/TopicSelector";
import QuestionCard from "../components/QuestionCard";
import AnswerInput from "../components/AnswerInput";
import FeedbackPanel from "../components/FeedbackPanel";
import ProgressHistory from "../components/ProgressHistory";
import { useInterviewAssistant } from "../hooks/useInterviewAssistant";


function InterviewPage() {
  const {
    topic,
    setTopic,
    question,
    answer,
    setAnswer,
    feedback,
    questionSource,
    questionDifficulty,
    score,
    previousScore,
    scoreDelta,
    loadingQuestion,
    loadingEvaluation,
    strengths,
    weaknesses,
    improvement,
    modelAnswer,
    attempts,
    loadingAttempts,
    toasts,
    error,
    averageScore,
    getQuestion,
    evaluateAnswer
  } = useInterviewAssistant();

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white via-slate-50 to-cyan-50 flex overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-28 -left-20 h-72 w-72 rounded-full bg-cyan-200/45 blur-3xl" />
        <div className="absolute top-1/3 -right-16 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-teal-100/40 blur-3xl" />
      </div>

      <ToastContainer toasts={toasts} />
      <aside className="relative z-10 hidden lg:block w-80 lg:w-96 shrink-0 bg-white/90 border-r border-gray-300 p-6 backdrop-blur-sm">
        <div className="motion-item" style={{ animationDelay: "0ms" }}>
          <ProgressHistory
            attempts={attempts}
            loadingAttempts={loadingAttempts}
            averageScore={averageScore}
          />
        </div>
      </aside>

      <main className="relative z-10 flex-1 flex justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 pb-48 sm:pb-16">
        <div className="w-full max-w-5xl lg:max-w-6xl space-y-8 sm:space-y-10">
          <div
            className="panel panel-header hover:shadow-md transition-all duration-200 motion-item"
            style={{ animationDelay: "60ms" }}
          >
            <h1 className="type-display font-bold text-[#0f172a]">
              AI Interview Assistant
            </h1>
            <p className="type-body text-muted mt-2">
              Practice technical interviews with AI-powered feedback
            </p>
            <p className="type-caption text-cyan-600 mt-2 font-medium">Built by Laxmikant Shinde</p>
          </div>

          <div
            className="panel panel-topic hover:shadow-md transition-all duration-200 motion-item"
            style={{ animationDelay: "120ms" }}
          >
            <TopicSelector topic={topic} onChange={setTopic} />

            {loadingQuestion && (
              <div className="text-center text-gray-400 animate-pulse mt-4">Generating AI question...</div>
            )}
          </div>

          <div className="motion-item" style={{ animationDelay: "180ms" }}>
            <QuestionCard
              question={question}
              questionSource={questionSource}
              questionDifficulty={questionDifficulty}
            />
            {!question && !loadingQuestion && (
              <p className="text-center text-gray-500 mt-3">
                Start your interview by generating a question
              </p>
            )}
          </div>

          <div
            className="panel panel-answer hover:shadow-md transition-all duration-200 motion-item"
            style={{ animationDelay: "240ms" }}
          >
            <AnswerInput answer={answer} onChange={setAnswer} />
          </div>

          <div className="panel panel-controls motion-item" style={{ animationDelay: "280ms" }}>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
            <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <button
                  onClick={getQuestion}
                  disabled={loadingQuestion}
                  className="btn-premium w-full py-8 rounded-3xl font-bold text-xl sm:text-2xl text-white bg-gradient-to-br from-cyan-400 via-cyan-500 to-blue-600 hover:from-cyan-500 hover:via-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed letter-spacing-wider"
                >
                  🚀 {question ? "Next Question" : "Generate"}
                </button>

                <button
                  onClick={evaluateAnswer}
                  disabled={loadingEvaluation || !question || !answer.trim()}
                  className="btn-premium w-full py-8 rounded-3xl font-bold text-xl sm:text-2xl text-white bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 hover:from-emerald-500 hover:via-emerald-600 hover:to-green-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed letter-spacing-wider"
                >
                  {loadingEvaluation ? "⏳ Evaluating..." : "✅ Evaluate"}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-center">
              <p>⚠️ Could not fetch question</p>
              <p className="text-sm mt-1">{error}</p>
              <button
                onClick={getQuestion}
                className="mt-2 text-cyan-600 font-medium underline"
              >
                Try Again
              </button>
            </div>
          )}

          <div className={`feedback-shell ${feedback ? "feedback-shell-open" : "feedback-shell-closed"}`}>
            <FeedbackPanel
              feedback={feedback}
              score={score}
              previousScore={previousScore}
              scoreDelta={scoreDelta}
              strengths={strengths}
              weaknesses={weaknesses}
              improvement={improvement}
              modelAnswer={modelAnswer}
            />
          </div>

          <div className="lg:hidden mt-6 motion-item" style={{ animationDelay: "320ms" }}>
            <ProgressHistory
              attempts={attempts}
              loadingAttempts={loadingAttempts}
              averageScore={averageScore}
            />
          </div>
        </div>
      </main>

      <div className="mobile-action-bar sm:hidden">
        <button
          onClick={getQuestion}
          disabled={loadingQuestion}
          className="btn-premium inline-flex items-center justify-center gap-2 w-full py-6 rounded-2xl font-bold text-lg text-white bg-gradient-to-br from-cyan-400 via-cyan-500 to-blue-600 hover:from-cyan-500 hover:via-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          🚀 {loadingQuestion ? "Generating..." : question ? "Next Q" : "Generate"}
        </button>
        <button
          onClick={evaluateAnswer}
          disabled={loadingEvaluation || !question || !answer.trim()}
          className="btn-premium inline-flex items-center justify-center gap-2 w-full py-6 rounded-2xl font-bold text-lg text-white bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 hover:from-emerald-500 hover:via-emerald-600 hover:to-green-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loadingEvaluation ? "⏳ Eval..." : "✅ Evaluate"}
        </button>
      </div>
    </div>
  );
}

export default InterviewPage;
