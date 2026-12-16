import { useState } from "react";
import { awardNames, criteria, requirementFiles } from "../data/committeeData.js";

const start = awardNames.map((name) => ({ name, docs: requirementFiles, criteria }));

export default function WithRequirements() {
  const [awards, setAwards] = useState(start);
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState(null);
  const view = draft || awards[index];
  const total = view.criteria.reduce((s, c) => s + Number(c.weight), 0);
  const valid = view.name.trim() && total === 100;

  const change = (patch) => setDraft({ ...draft, ...patch });
  const setCriterion = (i, patch) =>
    change({ criteria: view.criteria.map((c, j) => (j === i ? { ...c, ...patch } : c)) });

  function save() {
    const isNew = draft.isNew;
    const saved = { name: draft.name, docs: draft.docs.filter(Boolean), criteria: draft.criteria };
    setAwards(isNew ? [...awards, saved] : awards.map((a, i) => (i === index ? saved : a)));
    if (isNew) setIndex(awards.length);
    setDraft(null);
  }

  return (
    <div className="split">
      <div className="card">
        <button className="btn-gold" onClick={() => setDraft({ isNew: true, name: "", docs: [""], criteria: [{ name: "", weight: 0 }] })}>
          + Add Award
        </button>
        {awards.map((a, i) => (
          <button key={i} className={i === index && !draft?.isNew ? "item on" : "item"} onClick={() => { setIndex(i); setDraft(null); }}>
            {a.name}
          </button>
        ))}
      </div>
      <div className="card">
        {draft ? (
          <input className="select-full" placeholder="Award name" value={view.name} onChange={(e) => change({ name: e.target.value })} />
        ) : (
          <div className="bar">
            <p className="card-title">{view.name}</p>
            <button className="btn-gold btn-xs" onClick={() => setDraft(view)}>Edit</button>
          </div>
        )}
        <p className="card-title">Required Documents</p>
        {view.docs.map((d, i) => draft ? (
          <div key={i} className="bar">
            <input className="select-full" value={d} onChange={(e) => change({ docs: view.docs.map((x, j) => (j === i ? e.target.value : x)) })} />
            <button className="btn-outline btn-xs" onClick={() => change({ docs: view.docs.filter((_, j) => j !== i) })}>Delete</button>
          </div>
        ) : <div key={i} className="file-row">{d}</div>)}
        {draft && <button className="btn-outline btn-xs" onClick={() => change({ docs: [...view.docs, ""] })}>+ Add document</button>}

        <p className="card-title">Criteria and Weights</p>
        {view.criteria.map((c, i) => draft ? (
          <div key={i} className="bar">
            <input className="select-full" value={c.name} onChange={(e) => setCriterion(i, { name: e.target.value })} />
            <input className="score-input" type="number" value={c.weight} onChange={(e) => setCriterion(i, { weight: Number(e.target.value) })} />
            <button className="btn-outline btn-xs" onClick={() => change({ criteria: view.criteria.filter((_, j) => j !== i) })}>Delete</button>
          </div>
        ) : <div key={i} className="file-row"><span>{c.name}</span><span>{c.weight}%</span></div>)}
        {draft && <button className="btn-outline btn-xs" onClick={() => change({ criteria: [...view.criteria, { name: "", weight: 0 }] })}>+ Add criteria</button>}
        <p className={total === 100 ? "total-score" : "field-error"}>Total: {total}% {total !== 100 && "(must be 100%)"}</p>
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