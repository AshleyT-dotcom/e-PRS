import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addAward, withReqAwards } from "../data/requirementsData.js";

export default function AddAward() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  const [docs, setDocs] = useState([""]);
  const [rows, setRows] = useState([{ name: "", weight: "" }]);

  const trimmed = name.trim();
  const duplicate = withReqAwards.some(
    (a) => a.name.toLowerCase() === trimmed.toLowerCase()
  );
  const cleanDocs = docs.map((d) => d.trim()).filter(Boolean);
  const total = rows.reduce((sum, r) => sum + (Number(r.weight) || 0), 0);
  const rowsOk = rows.every(
    (r) => r.name.trim() && /^[1-9]\d{0,2}$/.test(r.weight.trim())
  );
  const valid =
    Boolean(trimmed) && !duplicate && cleanDocs.length > 0 && rowsOk && total === 100;

  let nameError = "";
  if (touched && !trimmed) nameError = "The award name is required.";
  else if (duplicate) nameError = "This award already exists.";

  const totalClass = total === 100 ? "total-good" : total === 0 ? "" : "total-bad";
  const totalText =
    total === 100 || total === 0 ? `${total}%` : `${total}% (must be 100%)`;

  function changeDoc(index, value) {
    setDocs(docs.map((d, i) => (i === index ? value : d)));
  }

  function removeDoc(index) {
    if (docs.length === 1) setDocs([""]);
    else setDocs(docs.filter((_, i) => i !== index));
  }

  function changeRow(index, field, value) {
    setRows(rows.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  }

  function removeRow(index) {
    if (rows.length === 1) setRows([{ name: "", weight: "" }]);
    else setRows(rows.filter((_, i) => i !== index));
  }

  function handleSave() {
    if (!valid) return;
    addAward({
      name: trimmed,
      documents: cleanDocs,
      criteria: rows.map((r) => ({
        name: r.name.trim(),
        weight: Number(r.weight),
      })),
    });
    navigate("/with-requirements", { state: { toast: "Award added." } });
  }

  return (
    <div>
      <button
        type="button"
        className="btn-outline btn-back"
        onClick={() => navigate("/with-requirements")}
      >
        ← Back
      </button>

      <div className="form-card">
        <p className="panel-title">Award name</p>
        <div className="name-row">
          <input
            className={nameError ? "text-input error" : "text-input"}
            placeholder="Type the award name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setTouched(true)}
          />
          {nameError && <span className="inline-error">{nameError}</span>}
        </div>
      </div>

      <div className="two-col">
        <div className="form-card">
          <p className="panel-title">Required Documents</p>
          <p className="hint">List the files the employee must send.</p>
          {docs.map((text, i) => (
            <div className="row-line" key={i}>
              <input
                className="text-input"
                placeholder="Type a required document"
                value={text}
                onChange={(e) => changeDoc(i, e.target.value)}
              />
              <button type="button" className="btn-outline btn-xs" onClick={() => removeDoc(i)}>
                Delete
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-outline btn-xs"
            onClick={() => setDocs([...docs, ""])}
          >
            + Add document
          </button>
        </div>

        <div className="form-card">
          <p className="panel-title">Criteria and Weights</p>
          <p className="hint">The weights must add up to 100%.</p>

          <div className="crit-grid head">
            <span>Criteria</span>
            <span>Weight (%)</span>
            <span />
            <span />
          </div>

          {rows.map((r, i) => (
            <div className="crit-grid" key={i}>
              <input
                className="text-input"
                placeholder="Criteria name"
                value={r.name}
                onChange={(e) => changeRow(i, "name", e.target.value)}
              />
              <input
                className="weight-input"
                inputMode="numeric"
                placeholder="0"
                value={r.weight}
                onChange={(e) => changeRow(i, "weight", e.target.value)}
              />
              <span>%</span>
              <button type="button" className="btn-outline btn-xs" onClick={() => removeRow(i)}>
                Delete
              </button>
            </div>
          ))}

          <button
            type="button"
            className="btn-outline btn-xs"
            onClick={() => setRows([...rows, { name: "", weight: "" }])}
          >
            + Add criteria
          </button>

          <div className="total-line">
            <span>Total</span>
            <span className={totalClass}>{totalText}</span>
          </div>
        </div>
      </div>

      <div className="action-row">
        <button type="button" className="btn-outline" onClick={() => navigate("/with-requirements")}>
          Cancel
        </button>
        <button type="button" className="btn-save-award" disabled={!valid} onClick={handleSave}>
          Save Award
        </button>
      </div>
    </div>
  );
}