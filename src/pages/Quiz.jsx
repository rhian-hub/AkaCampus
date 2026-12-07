import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getSchools } from "../services/schoolService";
import { FIELDS, OWNERSHIP, LEVELS, tagWeight } from "../data/tags";
import "../styles/quiz.css";

const KEYS = ["fields", "locs", "own", "level"];

// Pre-fill from saved tags so retaking the quiz starts from the last answers
function seed(tags) {
  const ids = tags.map((tag) => tag.id);
  return {
    fields: ids.filter((id) => id.startsWith("field:")),
    locs: ids.filter((id) => id.startsWith("loc:")),
    own: ids.filter((id) => id.startsWith("own:")),
    level: ids.filter((id) => id.startsWith("level:")),
  };
}

export default function Quiz() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [areas, setAreas] = useState(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(() => seed(user.tags || []));
  const titleRef = useRef(null);

  useEffect(() => {
    let ignore = false;
    getSchools().then((schools) => {
      if (!ignore) setAreas([...new Set(schools.map((s) => s.location).filter(Boolean))].sort());
    });
    return () => { ignore = true; };
  }, []);

  const steps = useMemo(() => [
    {
      key: "fields",
      title: "What would you like to study?",
      hint: "Pick one or more.",
      multi: true,
      required: true,
      options: FIELDS.map((f) => ({ id: f.id, icon: f.icon, label: f.label })),
    },
    {
      key: "locs",
      title: "Where in Aklan would you like to study?",
      hint: "Pick any municipality that works for you, or skip this one.",
      multi: true,
      options: (areas || []).map((area) => ({ id: `loc:${area}`, icon: "📍", label: area })),
    },
    {
      key: "own",
      title: "Public or private college?",
      hint: "Choose one, or skip if you're open to both.",
      multi: false,
      options: OWNERSHIP.map((o) => ({ id: o.id, icon: o.icon, label: o.choice, desc: o.desc })),
    },
    {
      key: "level",
      title: "What kind of program are you looking for?",
      hint: "Choose one, or skip if you're not sure yet.",
      multi: false,
      options: LEVELS.map((l) => ({ id: l.id, icon: l.icon, label: l.choice, desc: l.desc })),
    },
  ], [areas]);

  const current = steps[step];
  const chosen = answers[current.key];
  const isLast = step === steps.length - 1;
  const canContinue = !(current.required && chosen.length === 0);

  // Move keyboard and screen-reader focus to the new question
  useEffect(() => { titleRef.current?.focus(); }, [step]);

  const toggle = (id) => {
    setAnswers((prev) => {
      const list = prev[current.key];
      const has = list.includes(id);
      let next;
      if (current.multi) next = has ? list.filter((x) => x !== id) : [...list, id];
      else next = has ? [] : [id];
      return { ...prev, [current.key]: next };
    });
  };

  const finish = () => {
    const tags = KEYS.flatMap((key) => answers[key]).map((id) => ({ id, weight: tagWeight(id) }));
    updateUser({ tags, quizDone: true });
    navigate("/for-you");
  };

  const leave = () => {
    if (!user.quizDone) updateUser({ quizDone: true });
    navigate("/for-you");
  };

  return (
    <div className="page quiz-page">
      {!user.quizDone && <span className="eyebrow quiz-welcome">Welcome, {user.username}</span>}
      <section className="quiz-card">
        <div className="quiz-progress">
          <span>Question {step + 1} of {steps.length}</span>
          <div
            className="quiz-bar"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-valuenow={step + 1}
          >
            <span style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
          </div>
        </div>

        <h1 id="quiz-title" ref={titleRef} tabIndex={-1}>{current.title}</h1>
        <p className="muted">{current.hint}</p>

        {areas === null && current.key === "locs" ? (
          <p className="muted">Loading municipalities...</p>
        ) : (
          <div className="quiz-options" role="group" aria-labelledby="quiz-title">
            {current.options.map((option) => {
              const on = chosen.includes(option.id);
              return (
                <button
                  type="button"
                  key={option.id}
                  className={`quiz-option ${on ? "selected" : ""}`}
                  aria-pressed={on}
                  onClick={() => toggle(option.id)}
                >
                  <span className="opt-icon" aria-hidden="true">{option.icon}</span>
                  <span>
                    <strong>{option.label}</strong>
                    {option.desc && <small>{option.desc}</small>}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="quiz-actions">
          <div className="quiz-actions-left">
            {step > 0 && (
              <button type="button" className="button button-outline" onClick={() => setStep(step - 1)}>
                Back
              </button>
            )}
            <button type="button" className="quiz-skip" onClick={leave}>
              {user.quizDone ? "Cancel" : "Skip for now"}
            </button>
          </div>
          <button
            type="button"
            className="button button-primary"
            disabled={!canContinue}
            onClick={isLast ? finish : () => setStep(step + 1)}
          >
            {isLast ? "See my colleges" : "Next"}
          </button>
        </div>
      </section>
    </div>
  );
}
