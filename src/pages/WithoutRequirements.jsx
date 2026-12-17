import { useState } from "react";
import Toast, { useToast } from "../components/Toast.jsx";
import {
  addRecipient,
  chancellorAwards,
  deleteRecipient,
  recipientsOf,
  sendToArchive,
  updateRecipient,
  withoutSingles,
} from "../data/requirementsData.js";

const empty = { name: "", years: "", position: "" };

export default function WithoutRequirements() {
  const [mode, setMode] = useState("view");
  const [award, setAward] = useState("Loyalty Award");
  const [, refresh] = useState(0);
  const [toast, setToast] = useToast();
  const [form, setForm] = useState(empty);
  const [formError, setFormError] = useState("");
  const [editId, setEditId] = useState(null);
  const [draft, setDraft] = useState(empty);
  const [draftError, setDraftError] = useState("");

  const year = String(new Date().getFullYear());
  const isLoyalty = award === "Loyalty Award";
  const list = recipientsOf(award);
  const viewColumns = isLoyalty ? 4 : 3;
  const editColumns = isLoyalty ? 5 : 4;

  function bump() {
    refresh((n) => n + 1);
  }

  function resetForms() {
    setForm(empty);
    setFormError("");
    setEditId(null);
    setDraft(empty);
    setDraftError("");
  }

  function check(values) {
    if (!values.name.trim()) return "Type the name.";
    if (isLoyalty && !/^[1-9]\d*$/.test(values.years.trim())) {
      return "Years of Service must be a whole number.";
    }
    return "";
  }

  function pickAward(name) {
    setAward(name);
    resetForms();
  }

  function openEdit() {
    resetForms();
    setMode("edit");
  }

  function goBack() {
    resetForms();
    setMode("view");
  }

  function handleAdd() {
    const message = check(form);
    if (message) {
      setFormError(message);
      return;
    }
    addRecipient(award, {
      name: form.name.trim(),
      years: isLoyalty ? form.years.trim() : "",
      position: form.position.trim(),
    });
    setForm(empty);
    setFormError("");
    bump();
  }

  function startEdit(r) {
    setEditId(r.id);
    setDraft({ name: r.name, years: r.years, position: r.position });
    setDraftError("");
  }

  function saveEdit() {
    const message = check(draft);
    if (message) {
      setDraftError(message);
      return;
    }
    updateRecipient(award, editId, {
      name: draft.name.trim(),
      years: isLoyalty ? draft.years.trim() : "",
      position: draft.position.trim(),
    });
    setEditId(null);
    setDraftError("");
    bump();
  }

  function handleDelete(id) {
    deleteRecipient(award, id);
    if (editId === id) setEditId(null);
    bump();
  }

  function handleSend() {
    sendToArchive(award, year);
    resetForms();
    setMode("view");
    setToast("Sent to Archive.");
    bump();
  }

  // ---------- Screen 2: Edit ----------
  if (mode === "edit") {
    return (
      <div>
        <Toast message={toast} />

        <button type="button" className="btn-outline btn-back" onClick={goBack}>
          ← Back
        </button>

        <div className="without-head">
          <h3 className="panel-title big">{award}</h3>
          <button
            type="button"
            className="btn-gold"
            disabled={list.length === 0}
            onClick={handleSend}
          >
            Send to Archive
          </button>
        </div>

        <div className="table-card tall">
          <table className="data-table">
            <thead>
              <tr>
                <th className="ctr">No.</th>
                <th>Name</th>
                {isLoyalty && <th className="ctr">Years of Service</th>}
                <th>Position</th>
                <th className="ctr">Action</th>
              </tr>
            </thead>
            <tbody>
              {list.length === 0 && (
                <tr>
                  <td colSpan={editColumns} className="empty-cell">
                    No recipients yet. Add the first one below.
                  </td>
                </tr>
              )}

              {list.map((r, i) =>
                editId === r.id ? (
                  <tr key={r.id}>
                    <td className="ctr">{i + 1}</td>
                    <td>
                      <input
                        className="text-input"
                        value={draft.name}
                        onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      />
                    </td>
                    {isLoyalty && (
                      <td>
                        <input
                          className="text-input center"
                          inputMode="numeric"
                          value={draft.years}
                          onChange={(e) => setDraft({ ...draft, years: e.target.value })}
                        />
                      </td>
                    )}
                    <td>
                      <input
                        className="text-input"
                        value={draft.position}
                        onChange={(e) => setDraft({ ...draft, position: e.target.value })}
                      />
                    </td>
                    <td className="ctr">
                      <button type="button" className="btn-gold-xs" onClick={saveEdit}>
                        Save
                      </button>{" "}
                      <button
                        type="button"
                        className="btn-outline btn-xs"
                        onClick={() => setEditId(null)}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ) : (
                  <tr key={r.id}>
                    <td className="ctr">{i + 1}</td>
                    <td>{r.name}</td>
                    {isLoyalty && <td className="ctr">{r.years}</td>}
                    <td>{r.position}</td>
                    <td className="ctr">
                      <button
                        type="button"
                        className="btn-outline btn-xs"
                        onClick={() => startEdit(r)}
                      >
                        Edit
                      </button>{" "}
                      <button
                        type="button"
                        className="btn-outline btn-xs"
                        onClick={() => handleDelete(r.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )}

              <tr className="add-row">
                <td className="ctr">
                  <input
                    className="text-input center"
                    value={list.length + 1}
                    readOnly
                    aria-label="Number"
                  />
                </td>
                <td>
                  <input
                    className="text-input"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </td>
                {isLoyalty && (
                  <td>
                    <input
                      className="text-input center"
                      inputMode="numeric"
                      placeholder="Years of Service"
                      value={form.years}
                      onChange={(e) => setForm({ ...form, years: e.target.value })}
                    />
                  </td>
                )}
                <td>
                  <input
                    className="text-input"
                    placeholder="Position"
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                  />
                </td>
                <td className="ctr">
                  <button type="button" className="btn-gold-xs" onClick={handleAdd}>
                    + Add
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          {formError && <p className="form-error">{formError}</p>}
          {draftError && editId !== null && <p className="form-error">{draftError}</p>}
        </div>
      </div>
    );
  }

  // ---------- Screen 1 at 3: View ----------
  return (
    <div>
      <Toast message={toast} />

      <div className="req-layout">
        <div className="award-list plain">
          {withoutSingles.map((name) => (
            <button
              key={name}
              type="button"
              className={name === award ? "award-btn on" : "award-btn"}
              onClick={() => pickAward(name)}
            >
              {name}
            </button>
          ))}

          <div className="group-head">
            Chancellor Citation Awards ({chancellorAwards.length})
          </div>

          {chancellorAwards.map((name) => (
            <button
              key={name}
              type="button"
              className={name === award ? "award-btn child on" : "award-btn child"}
              onClick={() => pickAward(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="table-card">
          <div className="without-head">
            <h3 className="panel-title big">
              {award} · Recipients {year}
            </h3>
            <button type="button" className="btn-gold" onClick={openEdit}>
              Edit
            </button>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th className="ctr">No.</th>
                <th>Name</th>
                {isLoyalty && <th className="ctr">Years of Service</th>}
                <th>Position</th>
              </tr>
            </thead>
            <tbody>
              {list.length === 0 && (
                <tr>
                  <td colSpan={viewColumns} className="empty-cell">
                    No recipients yet. Click Edit to add.
                  </td>
                </tr>
              )}
              {list.map((r, i) => (
                <tr key={r.id}>
                  <td className="ctr">{i + 1}</td>
                  <td>{r.name}</td>
                  {isLoyalty && <td className="ctr">{r.years}</td>}
                  <td>{r.position}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}