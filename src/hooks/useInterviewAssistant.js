import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchAttempts, fetchQuestion, submitEvaluation } from "../services/interviewApi";

export function useInterviewAssistant() {
  const [topic, setTopic] = useState("MERN");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [questionSource, setQuestionSource] = useState("");
  const [questionDifficulty, setQuestionDifficulty] = useState("");
  const [score, setScore] = useState(null);
  const [previousScore, setPreviousScore] = useState(null);
  const [scoreDelta, setScoreDelta] = useState(null);
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [loadingEvaluation, setLoadingEvaluation] = useState(false);
  const [strengths, setStrengths] = useState([]);
  const [weaknesses, setWeaknesses] = useState([]);
  const [improvement, setImprovement] = useState("");
  const [modelAnswer, setModelAnswer] = useState("");
  const [attempts, setAttempts] = useState([]);
  const [loadingAttempts, setLoadingAttempts] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [error, setError] = useState("");

  const averageScore = useMemo(() => {
    const scoredAttempts = attempts.filter((item) => typeof item.score === "number");
    if (scoredAttempts.length === 0) {
      return null;
    }

    const total = scoredAttempts.reduce((sum, item) => sum + item.score, 0);
    return Number((total / scoredAttempts.length).toFixed(1));
  }, [attempts]);

  const addToast = useCallback((message, type = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((current) => [...current, { id, message, type }]);

    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  const loadAttempts = useCallback(async (selectedTopic) => {
    setLoadingAttempts(true);

    try {
      const rows = await fetchAttempts(selectedTopic, 8);
      setAttempts(rows);
    } catch {
      setAttempts([]);
    } finally {
      setLoadingAttempts(false);
    }
  }, []);

  const getQuestion = useCallback(async () => {
    setLoadingQuestion(true);
    setError("");
    addToast("Generating interview question...", "info");

    try {
      const data = await fetchQuestion(topic);
      setQuestion(data.question);
      setQuestionSource(data.source || "ai");
      setQuestionDifficulty(data.difficulty || "Medium");
      setAnswer("");
      setFeedback("");
      setScore(null);
      setPreviousScore(null);
      setScoreDelta(null);
      setStrengths([]);
      setWeaknesses([]);
      setImprovement("");
      setModelAnswer("");
      const sourceLabel = data.source === "database" ? "database" : "AI";
      addToast(`Question generated from ${sourceLabel}.`, "success");
      window.setTimeout(() => {
        window.scrollTo({ top: 300, behavior: "smooth" });
      }, 80);
    } catch (requestError) {
      const message = requestError?.response?.data?.error || "Could not fetch question.";
      setError(message);
      addToast(message, "error");
    } finally {
      setLoadingQuestion(false);
    }
  }, [addToast, topic]);

  const evaluateAnswer = useCallback(async () => {
    if (!question || !answer.trim()) {
      const message = "Generate a question and enter an answer first.";
      setError(message);
      addToast(message, "error");
      return;
    }

    setLoadingEvaluation(true);
    setError("");
    addToast("Evaluating your answer...", "info");

    try {
      const currentScore = score;
      const data = await submitEvaluation({
        question,
        answer,
        topic
      });

      setFeedback(data.feedback || "");
      const nextScore = typeof data.score === "number" ? data.score : null;
      setScore(nextScore);
      setStrengths(Array.isArray(data.strengths) ? data.strengths : []);
      setWeaknesses(Array.isArray(data.weaknesses) ? data.weaknesses : []);
      setImprovement(typeof data.improvement === "string" ? data.improvement : "");
      setModelAnswer(typeof data.model_answer === "string" ? data.model_answer : "");

      if (typeof currentScore === "number" && typeof nextScore === "number") {
        const delta = Number((nextScore - currentScore).toFixed(1));
        setPreviousScore(currentScore);
        setScoreDelta(delta);
      } else {
        setPreviousScore(null);
        setScoreDelta(null);
      }

      addToast(
        typeof currentScore === "number" ? "Re-evaluation complete." : "Evaluation complete.",
        "success"
      );
      window.setTimeout(() => {
        window.scrollTo({ top: 600, behavior: "smooth" });
      }, 80);
      loadAttempts(topic);
    } catch (requestError) {
      const message = requestError?.response?.data?.error || "Could not evaluate answer.";
      setError(message);
      addToast(message, "error");
    } finally {
      setLoadingEvaluation(false);
    }
  }, [addToast, answer, loadAttempts, question, score, topic]);

  useEffect(() => {
    loadAttempts(topic);
  }, [loadAttempts, topic]);

  return {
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
  };
}
