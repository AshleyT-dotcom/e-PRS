import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Toast, { useToast } from "../components/Toast.jsx";
import { deleteAward, updateAward, withReqAwards } from "../data/requirementsData.js";

function isWeight(value) {
  return /^\d{1,3}$/.test(String(value).trim());
}

export default function WithRequirements() {
  const navigate = useNavigate();
  const location = useLocation();
  const [toast, setToast] = useToast(location.state?.toast || "");
  const [selectedId, setSelectedId] = useState(
    withReqAwards[0] ? withReqAwards[0].id : null
  );
  const [editing, setEditing] = useState(false);
  const [editDocs, setEditDocs] = useState(false);
  const [docs, setDocs] = useState([]);
  const [weights, setWeights] = useState([]);
  const [newDoc, setNewDoc] = useState("");
  const [docError, setDocError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const award = withReqAwards.find((a) => a.id === selectedId) || withReqAwards[0];

  if (!award) {
    return (
      <div className="req-layout">
        <Toast message={toast} />
        <div>
          <button
            type="button"
            className="btn-add-award"
            onClick={() => navigate("/with-requirements/new")}
          >
            + Add Award
          </button>
        </div>
        <div className="panel-card">No awards yet. Click + Add Award to create one.</div>
      </div>
    );
  }

  const weightsOk = weights.every(isWeight);
  const total = editing
    ? weights.reduce((sum, w) => sum + (Number(w) || 0), 0)
    : award.criteria.reduce((sum, c) => sum + c.weight, 0);
  const weightProblem = editing && (!weightsOk || total !== 100);
  const canSave = editing && weightsOk && total === 100 && docs.length > 0;
  const shownDocs = editing ? docs : award.documents;

  function startEdit() {
    setDocs([...award.documents]);
    setWeights(award.criteria.map((c) => String(c.weight)));
    setNewDoc("");
    setDocError("");
    setEditing(true);
    setEditDocs(true);
  }

  function cancelEdit() {
    setEditing(false);
    setEditDocs(false);
    setDocError("");
  }

  function handleDocsButton() {
    if (!editing) startEdit();
    else setEditDocs(!editDocs);
  }

  function addDoc() {
    const text = newDoc.trim();
    if (!text) {
      setDocError("Type the requirement first.");
      return;
    }
    if (docs.some((d) => d.toLowerCase() === text.toLowerCase())) {
      setDocError("That requirement is already in the list.");
      return;
    }
    setDocs([...docs, text]);
    setNewDoc("");
    setDocError("");
  }

  function removeDoc(index) {
    setDocs(docs.filter((_, i) => i !== index));
  }

  function changeWeight(index, value) {
    setWeights(weights.map((w, i) => (i === index ? value : w)));
  }

  function saveChanges() {
    updateAward(award.id, {
      documents: docs,
      criteria: award.criteria.map((c, i) => ({
        name: c.name,
        weight: Number(weights[i]),
      })),
    });
    setEditing(false);
    setEditDocs(false);
    setToast("Award edited.");
  }

  function handleDeleteAward() {
    deleteAward(award.id);
    setConfirmDelete(false);
    setEditing(false);
    setEditDocs(false);
    setSelectedId(withReqAwards[0] ? withReqAwards[0].id : null);
    setToast("Award deleted.");
  }

  return (
    <div className="req-layout">
      <Toast message={toast} />

      <div>
        <button
          type="button"
          className="btn-add-award"
          disabled={editing}
          onClick={() => navigate("/with-requirements/new")}
        >
          + Add Award
        </button>
        <div className="award-list">
          {withReqAwards.map((a) => (
            <button
              key={a.id}
              type="button"
              disabled={editing}
              className={!editing && a.id === award.id ? "award-btn on" : "award-btn"}
              onClick={() => setSelectedId(a.id)}
            >
              {a.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="panel-card">
          <div className="panel-head">
            <span className="panel-title">Required Documents</span>
            <button type="button" className="btn-gold-xs" onClick={handleDocsButton}>
              {editing && editDocs ? "Done" : "Edit"}
            </button>
          </div>

          <ul className="doc-list">
            {shownDocs.map((text, i) => (
              <li key={text} className="doc-item">
                <span>• {text}</span>
                {editing && editDocs && (
                  <button
                    type="button"
                    className="btn-outline btn-xs"
                    onClick={() => removeDoc(i)}
                  >
                    Delete
                  </button>
                )}
              </li>
            ))}
          </ul>

          {editing && editDocs && (
            <div>
              <div className="add-line">
                <input
                  className={docError ? "text-input error" : "text-input"}
                  placeholder="New requirement"
                  value={newDoc}
                  onChange={(e) => {
                    setNewDoc(e.target.value);
                    setDocError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addDoc();
                  }}
                />
                <button type="button" className="btn-blue-xs" onClick={addDoc}>
                  + Add
                </button>
              </div>
              {docError && <p className="form-error">{docError}</p>}
            </div>
          )}
        </div>

        {weightProblem && (
          <div className="banner-err">
            <span className="err-icon">!</span>
            <span>
              <strong>
                {weightsOk ? "Weights must add up to 100%." : "Weights must be whole numbers."}
              </strong>
              <br />
              {weightsOk ? `Now the total is ${total}%. ` : ""}Fix it before saving.
            </span>
          </div>
        )}

        <div className="panel-card">
          <p className="panel-title">Criteria and Weights</p>
          <table className="data-table">
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Weight (%)</th>
              </tr>
            </thead>
            <tbody>
              {award.criteria.map((c, i) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td>
                    {editing ? (
                      <input
                        className={
                          weightProblem && weights[i] !== String(c.weight)
                            ? "weight-input error"
                            : "weight-input"
                        }
                        inputMode="numeric"
                        value={weights[i]}
                        aria-label={`${c.name} weight`}
                        onChange={(e) => changeWeight(i, e.target.value)}
                      />
                    ) : (
                      `${c.weight}%`
                    )}
                  </td>
                </tr>
              ))}
              <tr>
                <td>
                  <strong>Total</strong>
                </td>
                <td className={weightProblem ? "total-bad" : ""}>
                  <strong>
                    {total}%{weightProblem && weightsOk ? " (must be 100%)" : ""}
                  </strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {editing && (
          <div className="action-row">
            <button type="button" className="btn-outline" onClick={cancelEdit}>
              Cancel
            </button>
            <button
              type="button"
              className="btn-outline-blue"
              disabled={!canSave}
              onClick={saveChanges}
            >
              Save changes
            </button>
            <button
              type="button"
              className="btn-outline-blue"
              onClick={() => setConfirmDelete(true)}
            >
              Delete Award
            </button>
          </div>
        )}
      </div>

      {confirmDelete && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-icon">!</div>
            <h3>Delete this award?</h3>
            <p>
              {award.name} will be removed, with its documents and weights.
              <br />
              You cannot undo this.
            </p>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setConfirmDelete(false)}>
                Cancel
              </button>
              <button className="btn-gold" onClick={handleDeleteAward}>
                Delete Award
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}