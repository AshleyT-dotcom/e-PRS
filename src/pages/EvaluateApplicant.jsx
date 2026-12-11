import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  applicants,
  criteria,
  requirementFiles,
  saveScore,
} from "../data/committeeData.js";

function checkScore(index, raw) {
  if (raw.trim() === "") return "Enter a score.";
  const n = Number(raw);
  if (Number.isNaN(n) || n < 0) return "Enter a number from 0.";
  if (n > criteria[index].weight) {
    return `Cannot be more than ${criteria[index].weight}`;
  }
  return "";
}

function EvaluateForm({ id }) {
  const navigate = useNavigate();
  const person = applicants.find((a) => a.id === id);
  const readOnly = person ? person.status === "Scored" : true;

  const [values, setValues] = useState(
    person && person.scores ? person.scores.map(String) : criteria.map(() => "")
  );
  const [remarks, setRemarks] = useState(person?.remarks || "");
  const [errors, setErrors] = useState(criteria.map(() => ""));
  const [banner, setBanner] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [fileNote, setFileNote] = useState("");

  if (!person) {
    return (
      <div className="placeholder-card">
        <h2>Applicant not found</h2>
        <button
          type="button"
          className="btn-outline btn-small"
          onClick={() => navigate("/committee/for-evaluation")}
        >
          ‹ Back to list
        </button>
      </div>
    );
  }

  const total = values.reduce((sum, v) => sum + (Number(v) || 0), 0);

  function handleChange(index, raw) {
    const nextValues = values.map((v, i) => (i === index ? raw : v));
    setValues(nextValues);
    const msg = raw === "" ? "" : checkScore(index, raw);
    setErrors(errors.map((e, i) => (i === index ? msg : e)));
    setBanner("");
  }

  function handleSubmit() {
    const found = criteria.map((_, i) => checkScore(i, values[i]));
    setErrors(found);
    if (found.some(Boolean)) {
      setBanner("Fix the scores in red first.");
      return;
    }
    setBanner("");
    setConfirmOpen(true);
  }

  function confirmSubmit() {
    saveScore(person.id, values.map(Number), remarks);
    setConfirmOpen(false);
    setDone(true);
  }

  function goNext() {
    const next = applicants.find(
      (a) => a.status === "To Score" && a.id !== person.id
    );
    navigate(
      next
        ? `/committee/for-evaluation/${next.id}`
        : "/committee/for-evaluation"
    );
  }

  return (
    <div className="eval-grid">
      <div>
        <div className="card">
          <p className="card-title">
            {person.name} · {person.position}
          </p>
          <p className="card-sub">
            {person.award} · Forwarded by HR on {person.date}
          </p>
          <span
            className={
              person.status === "To Score" ? "tag tag-toscore" : "tag tag-scored"
            }
          >
            {person.status}
          </span>
        </div>

        <div className="card">
          <p className="card-title">Your Scores</p>
          <table className="data-table">
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Weight</th>
                <th>Your Score</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((c, i) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td>{c.weight}%</td>
                  <td>
                    <input
                      className={errors[i] ? "score-input error" : "score-input"}
                      inputMode="numeric"
                      value={values[i]}
                      readOnly={readOnly}
                      aria-label={`${c.name} score`}
                      onChange={(e) => handleChange(i, e.target.value)}
                    />
                    <span className="score-max">/ {c.weight}</span>
                    {errors[i] && <span className="score-error">{errors[i]}</span>}
                  </td>
                </tr>
              ))}
              <tr>
                <td>
                  <strong>Total</strong>
                </td>
                <td>
                  <strong>100%</strong>
                </td>
                <td className="total-score">{total} / 100</td>
              </tr>
            </tbody>
          </table>
        </div>

        {readOnly ? (
          <button
            type="button"
            className="btn-outline"
            onClick={() => navigate("/committee/for-evaluation")}
          >
            ‹ Back to list
          </button>
        ) : (
          <div className="submit-row">
            <button type="button" className="btn-gold" onClick={handleSubmit}>
              Submit Score
            </button>
            {banner && <span className="inline-error">{banner}</span>}
          </div>
        )}
      </div>

      <div>
        <div className="card">
          <p className="card-title">Files Submitted</p>
          {requirementFiles.map((name) => (
            <div key={name} className="file-row">
              <span>{name}</span>
              <button
                type="button"
                className="btn-outline btn-xs"
                onClick={() =>
                  setFileNote("Opening files will work when the server is connected.")
                }
              >
                View
              </button>
            </div>
          ))}
          {fileNote && <p className="table-foot">{fileNote}</p>}
        </div>

        <div className="card">
          <p className="card-title">AI reference (optional)</p>
          <p className="card-sub">
            Use it for long files. You still decide the score yourself.
          </p>
          <button
            type="button"
            className="btn-outline btn-xs"
            onClick={() => navigate("/committee/ai-assistant")}
          >
            Open AI Assistant
          </button>
        </div>

        <div className="card">
          <p className="card-title">Remarks (optional)</p>
          <textarea
            className="remarks"
            value={remarks}
            readOnly={readOnly}
            onChange={(e) => setRemarks(e.target.value)}
          />
        </div>
      </div>

      {confirmOpen && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-icon info">?</div>
            <h3>Submit your score?</h3>
            <p>
              Total score for {person.name}: {total} / 100.
              <br />
              Please check your scores before you submit.
            </p>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setConfirmOpen(false)}>
                Cancel
              </button>
              <button className="btn-gold" onClick={confirmSubmit}>
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {done && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-icon ok">✓</div>
            <h3>Score submitted</h3>
            <p>
              Your score for {person.name} is saved.
              <br />
              Thank you.
            </p>
            <div className="modal-actions">
              <button
                className="btn-outline"
                onClick={() => navigate("/committee/for-evaluation")}
              >
                Back to list
              </button>
              <button className="btn-gold" onClick={goNext}>
                Next applicant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EvaluateApplicant() {
  const { id } = useParams();
  return <EvaluateForm key={id} id={Number(id)} />;
}
