import { useState } from "react";
import Modal from "../components/Modal.jsx";
import { addRecord, citations, otherAwards } from "../data/ohrmData.js";

export default function WithoutRequirements() {
  const [award, setAward] = useState("Loyalty Award");
  const [lists, setLists] = useState({});
  const [name, setName] = useState("");
  const [years, setYears] = useState("");
  const [editing, setEditing] = useState(null);
  const [ask, setAsk] = useState(false);
  const rows = lists[award] || [];
  const loyalty = award === "Loyalty Award";
  const update = (next) => setLists({ ...lists, [award]: next });
  const reset = () => { setName(""); setYears(""); setEditing(null); };

  function add() {
    if (!name.trim()) return;
    const row = { name: name.trim(), years };
    update(editing === null ? [...rows, row] : rows.map((r, i) => (i === editing ? row : r)));
    reset();
  }
  function send() {
    rows.forEach((r) => addRecord({ type: "without", award, position: "", year: new Date().getFullYear(), ...r }));
    update([]);
    setAsk(false);
  }
  const item = (n, sub) => (
    <button key={n} className={`list-item ${sub ? "sub" : ""} ${n === award ? "on" : ""}`} onClick={() => { setAward(n); reset(); }}>{n}</button>
  );

  return (
    <div>
      <div className="info-bar">Click Send to Archive when you are done with an award.</div>
      <div className="split">
        <div className="card">
          {otherAwards.map((n) => item(n))}
          <p className="card-title">Chancellor Citation Awards ({citations.length})</p>
          {citations.map((n) => item(n, true))}
        </div>
        <div className="card">
          <p className="card-title">{award} · Recipients</p>
          <button className="btn-gold btn-xs" disabled={!rows.length} onClick={() => setAsk(true)}>Send to Archive</button>
          <table className="data-table">
            <thead><tr><th>Name / Unit</th>{loyalty && <th>Years of Service</th>}<th>Actions</th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{r.name}</td>{loyalty && <td>{r.years}</td>}
                  <td>
                    <button className="btn-outline btn-xs" onClick={() => { setName(r.name); setYears(r.years); setEditing(i); }}>Edit</button>{" "}
                    <button className="btn-outline btn-xs" onClick={() => { update(rows.filter((_, n) => n !== i)); reset(); }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="row">
            <input className="select-full" placeholder="Employee name or unit" value={name} onChange={(e) => setName(e.target.value)} />
            {loyalty && <input className="select-full" placeholder="Years" value={years} onChange={(e) => setYears(e.target.value)} />}
            <button className="btn-gold" onClick={add}>{editing === null ? "+ Add" : "Save"}</button>
          </div>
        </div>
      </div>
      {ask && (
        <Modal title="Send to Archive?" ok="Send to Archive" onOk={send} onClose={() => setAsk(false)}>
          <p>{award} · {rows.length} recipient(s). It will show in Archive · Without Requirements.</p>
        </Modal>
      )}
    </div>
  );
}