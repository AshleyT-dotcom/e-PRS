import { useState } from "react";
import { awards, saveAward } from "../data/ohrmData.js";

const blank = { name: "", docs: [""], criteria: [{ name: "", weight: 0 }] };

export default function WithRequirements() {
  const [selected, setSelected] = useState(awards[0]);
  const [draft, setDraft] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const view = draft || selected;
  const total = view.criteria.reduce((s, c) => s + Number(c.weight || 0), 0);
  const duplicate = isNew && awards.some((a) => a.name === draft?.name.trim());
  const valid = draft && draft.name.trim() && !duplicate && total === 100;

  const edit = (source, fresh) => { setDraft(structuredClone(source)); setIsNew(fresh); };
  const setDocs = (docs) => setDraft({ ...draft, docs });
  const setRows = (criteria) => setDraft({ ...draft, criteria });
  const setRow = (i, patch) => setRows(draft.criteria.map((c, n) => (n === i ? { ...c, ...patch } : c)));
  function save() {
    const award = { ...draft, name: draft.name.trim() };
    saveAward(award);
    setSelected(award);
    setDraft(null);
  }

  return (
    <div className="split">
      <div>
        <button className="btn-gold btn-wide" onClick={() => edit(blank, true)}>+ Add Award</button>
        <div className="card">
          {awards.map((a) => (
            <button key={a.name} className={a.name === view.name ? "list-item on" : "list-item"} onClick={() => { setSelected(a); setDraft(null); }}>{a.name}</button>
          ))}
        </div>
      </div>
      <div>
        {draft && isNew && (
          <div className="card">
            <p className="card-title">Award name</p>
            <input className="select-full" placeholder="Type the award name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            {(!draft.name.trim() || duplicate) && <p className="field-error">{duplicate ? "This award already exists." : "The award name is required."}</p>}
          </div>
        )}
        <div className="card">
          <p className="card-title">Required Documents</p>
          {!draft && <button className="btn-gold btn-xs" onClick={() => edit(selected, false)}>Edit</button>}
          {view.docs.map((d, i) => draft ? (
            <div key={i} className="row">
              <input className="select-full" value={d} onChange={(e) => setDocs(draft.docs.map((x, n) => (n === i ? e.target.value : x)))} />
              <button className="btn-outline btn-xs" onClick={() => setDocs(draft.docs.filter((_, n) => n !== i))}>Delete</button>
            </div>
          ) : <p key={i}>• {d}</p>)}
          {draft && <button className="btn-outline btn-xs" onClick={() => setDocs([...draft.docs, ""])}>+ Add document</button>}
        </div>
        <div className="card">
          <p className="card-title">Criteria and Weights</p>
          <table className="data-table">
            <thead><tr><th>Criteria</th><th>Weight (%)</th>{draft && <th />}</tr></thead>
            <tbody>
              {view.criteria.map((c, i) => draft ? (
                <tr key={i}>
                  <td><input className="select-full" value={c.name} onChange={(e) => setRow(i, { name: e.target.value })} /></td>
                  <td><input type="number" min="0" className="score-input" value={c.weight} onChange={(e) => setRow(i, { weight: Number(e.target.value) })} /></td>
                  <td><button className="btn-outline btn-xs" onClick={() => setRows(draft.criteria.filter((_, n) => n !== i))}>Delete</button></td>
                </tr>
              ) : <tr key={i}><td>{c.name}</td><td>{c.weight}%</td></tr>)}
            </tbody>
          </table>
          <p className={total === 100 ? "total-score" : "field-error"}>Total {total}%{total !== 100 && " (must be 100%)"}</p>
          {draft && <button className="btn-outline btn-xs" onClick={() => setRows([...draft.criteria, { name: "", weight: 0 }])}>+ Add criteria</button>}
        </div>
        {draft && (
          <div className="submit-row">
            <button className="btn-outline" onClick={() => setDraft(null)}>Cancel</button>
            <button className="btn-gold" disabled={!valid} onClick={save}>Save</button>
          </div>
        )}
      </div>
    </div>
  );
}