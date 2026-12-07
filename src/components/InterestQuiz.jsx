import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getSchools } from "../services/schoolService";
import { buildQuestions, computeTags } from "../data/quiz";
import "../styles/quiz.css";

// Pops up over the page after logging in (until the person answers or closes it once)
export default function InterestQuiz() {
  const { user, quizOpen } = useAuth();
  if (!user || !quizOpen) return null;
  return <QuizDialog />;
}

function QuizDialog() {
  const { user, updateUser, closeQuiz } = useAuth();
  const navigate = useNavigate();
  const [areas, setAreas] = useState([]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(user.answers || {});
  const headingRef = useRef(null);

  useEffect(() => {
    getSchools().then((schools) =>
      setAreas([...new Set(schools.map((school) => school.location).filter(Boolean))].sort())
    );
  }, []);

  const questions = useMemo(() => buildQuestions(areas), [areas]);
  const question = questions[step];
  const selected = answers[question.id] || [];
  const isLast = step === questions.length - 1;

  const close = () => {
    updateUser({ quizSeen: true });
    closeQuiz();
  };

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        updateUser({ quizSeen: true });
        closeQuiz();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const toggle = (optionId) => {
    const next = question.multi
      ? selected.includes(optionId)
        ? selected.filter((id) => id !== optionId)
        : [...selected, optionId]
      : selected.includes(optionId)
        ? []
        : [optionId];
    setAnswers({ ...answers, [question.id]: next });
  };

  const finish = () => {
    updateUser({ answers, tags: computeTags(questions, answers), quizSeen: true });
    closeQuiz();
    navigate("/for-you");
  };

  const handleNext = () => (isLast ? finish() : setStep(step + 1));

  return (
    <div className="quiz-overlay">
      <div className="quiz-dialog" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
        <div className="quiz-top">
          <p className="quiz-count">Question {step + 1} of {questions.length}</p>
          <button type="button" className="quiz-close" onClick={close} aria-label="Close and skip for now">
            Skip for now
          </button>
        </div>
        <div className="quiz-progress" aria-hidden="true">
          <span style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
        </div>

        <h2 id="quiz-title" ref={headingRef} tabIndex={-1}>{question.title}</h2>
        <p className="muted quiz-hint">{question.hint}</p>

        <div className="quiz-options">
          {question.options.map((option) => {
            const on = selected.includes(option.id);
            return (
              <button
                key={option.id}
                type="button"
                className={`quiz-option ${on ? "selected" : ""}`}
                aria-pressed={on}
                onClick={() => toggle(option.id)}
              >
                <span className="quiz-option-icon" aria-hidden="true">{option.icon}</span>
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        <div className="quiz-actions">
          <button type="button" className="button button-outline" onClick={() => setStep(step - 1)} disabled={step === 0}>
            Back
          </button>
          <button type="button" className="button button-primary" onClick={handleNext}>
            {isLast ? "Show my schools" : selected.length ? "Next" : "Skip question"}
          </button>
        </div>
      </div>
    </div>
  );
}
