import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getSchools } from "../services/schoolService";
import { allTagIds, tagMeta, tagWeight } from "../data/tags";
import { recommend } from "../utils/recommend";
import "../styles/quiz.css";

const PICKS = 3;

export default function ForYou() {
  const { user, updateUser } = useAuth();
  const [schools, setSchools] = useState(null);

  useEffect(() => {
    getSchools().then(setSchools);
  }, []);

  const tags = useMemo(() => user?.tags || [], [user]);
  const results = useMemo(() => (schools ? recommend(schools, tags) : []), [schools, tags]);
  const picks = results.slice(0, PICKS);
  const areas = useMemo(
    () => [...new Set((schools || []).map((school) => school.location).filter(Boolean))].sort(),
    [schools]
  );
  const suggestions = allTagIds(areas).filter((id) => !tags.some((tag) => tag.id === id));

  const removeTag = (id) => updateUser({ tags: tags.filter((tag) => tag.id !== id) });
  const addTag = (id) => updateUser({ tags: [...tags, { id, weight: tagWeight(id) }] });

  let status = "Loading...";
  if (schools !== null) {
    if (!tags.length) status = "Answer the questions to see matches";
    else if (results.length > PICKS) status = `Your top ${PICKS} of ${results.length} matching colleges`;
    else status = `${results.length} matching college(s)`;
  }

  return (
    <div className="page">
      <section className="page-intro">
        <span className="eyebrow">Picked for you</span>
        <h1>Hi {user.username}, here are your colleges.</h1>
        <p>These picks come from your answers. Change your tags below and they update right away.</p>
      </section>

      <div className="section-heading">
        <div>
          <h2>Recommended colleges</h2>
          <p className="muted">{status}</p>
        </div>
      </div>

      {schools !== null && !tags.length && (
        <div className="empty-state">
          <h3>No answers yet</h3>
          <p>Take the short quiz and we'll match you with colleges.</p>
          <Link to="/quiz" className="button button-primary empty-action">Answer a few questions</Link>
        </div>
      )}

      {tags.length > 0 && schools !== null && results.length === 0 && (
        <div className="empty-state">
          <h3>No colleges match these tags yet</h3>
          <p>Try removing a tag below, or browse the full list of colleges.</p>
        </div>
      )}

      {picks.length > 0 && (
        <div className="pick-grid">
          {picks.map(({ school, matched, reasons }) => (
            <article key={school.id} className="content-card school-card">
              <span className="eyebrow">{school.type} · {school.location}</span>
              <h3>{school.name}</h3>
              <p className="muted">Matches {matched.length} of your {tags.length} tags</p>
              <ul className="match-tags">
                {matched.map((id) => (
                  <li key={id}>{tagMeta(id).icon} {tagMeta(id).label}</li>
                ))}
              </ul>
              <ul className="reason-list">
                {reasons.map((reason) => <li key={reason}>{reason}</li>)}
              </ul>
              <Link to={`/schools/${school.id}`} className="button button-primary">View details</Link>
            </article>
          ))}
        </div>
      )}

      {schools !== null && (
        <section className="browse-more" aria-labelledby="browse-more-title">
          <div>
            <h2 id="browse-more-title">Can't choose what you're looking for?</h2>
            <p>Browse some more. Search every college, compare tuition and look at scholarships.</p>
          </div>
          <Link to="/" className="button">Browse some more</Link>
        </section>
      )}

      <section className="tag-panel">
        <div className="tag-panel-head">
          <h2>Your tags</h2>
          <Link to="/quiz" className="button button-outline button-sm">
            {tags.length ? "Retake the questions" : "Answer a few questions"}
          </Link>
        </div>

        {tags.length ? (
          <ul className="tag-list">
            {tags.map((tag) => {
              const meta = tagMeta(tag.id);
              return (
                <li key={tag.id} className="tag">
                  <span aria-hidden="true">{meta.icon}</span> {meta.label}
                  <button type="button" onClick={() => removeTag(tag.id)} aria-label={`Remove ${meta.label}`}>×</button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="muted">You don't have any tags yet.</p>
        )}

        {suggestions.length > 0 && (
          <details className="tag-add">
            <summary>Add more tags</summary>
            <ul className="tag-list">
              {suggestions.map((id) => {
                const meta = tagMeta(id);
                return (
                  <li key={id}>
                    <button type="button" className="tag tag-suggestion" onClick={() => addTag(id)}>
                      <span aria-hidden="true">{meta.icon}</span> {meta.label} <b aria-hidden="true">+</b>
                    </button>
                  </li>
                );
              })}
            </ul>
          </details>
        )}
      </section>

      <p className="data-note">
        Suggestions come from the programs and details listed on each college's profile. Confirm everything with the college.
      </p>
    </div>
  );
}
