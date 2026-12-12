import { useState } from "react";
import Modal from "../components/Modal.jsx";
import { addRecord, archive, awardNames, citations, otherAwards } from "../data/ohrmData.js";

export default function OhrmArchive() {
  const thisYear = new Date().getFullYear();
  const [type, setType] = useState("with");
  const [year, setYear] = useState(thisYear);
  const [award, setAward] = useState("Loyalty Award");
  const [form, setForm] = useState(null);
  const withReq = type === "with";
  const loyalty = !withReq && award === "Loyalty Award";
  const options = withReq ? awardNames : [...otherAwards, ...citations];
  const rows = archive.filter((r) => r.type === type && r.year === year && (withReq || r.award === award));
  const field = (key, label) => (
    <input className="select-full" placeholder={label} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
  );

  return (
    <div>
      <div className="toolbar">
        <button className={withReq ? "btn-blue" : "btn-outline"} onClick={() => setType("with")}>With Requirements</button>
        <button className={withReq ? "btn-outline" : "btn-blue"} onClick={() => setType("without")}>Without Requirements</button>
        <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
          {[thisYear, thisYear - 1].map((y) => <option key={y}>{y}</option>)}
        </select>
        <button className="btn-gold push" onClick={() => setForm({ award: withReq ? awardNames[0] : award, name: "", position: "", years: "" })}>+ Add Record</button>
      </div>
      {!withReq && (
        <select className="select-full" value={award} onChange={(e) => setAward(e.target.value)}>
          {options.map((n) => <option key={n}>{n}</option>)}
        </select>
      )}
      <div className="table-card">
        <h3 className="table-title">{withReq ? `Winners ${year} · With Requirements` : `${award} · ${year}`}</h3>
        {rows.length ? (
          <table className="data-table">
            <thead><tr>{withReq && <th>Award</th>}<th>{withReq ? "Winner" : "Awardee"}</th><th>Position</th>{loyalty && <th>Years of Service</th>}<th>Year</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.award + r.name}>{withReq && <td>{r.award}</td>}<td>{r.name}</td><td>{r.position}</td>{loyalty && <td>{r.years}</td>}<td>{r.year}</td></tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-box">
            No awardees for {year}. Try another year.
            {year !== thisYear && <p><button className="btn-gold" onClick={() => setYear(thisYear)}>Back to {thisYear}</button></p>}
          </div>
        )}
      </div>
      {form && (
        <Modal wide title="Add Record" ok="Save" disabled={!form.name.trim()} onClose={() => setForm(null)} onOk={() => { addRecord({ ...form, type, year }); if (!withReq) setAward(form.award); setForm(null); }}>
          <select className="select-full" value={form.award} onChange={(e) => setForm({ ...form, award: e.target.value })}>
            {options.map((n) => <option key={n}>{n}</option>)}
          </select>
          {field("name", "Name or unit")}
          {field("position", "Position")}
          {form.award === "Loyalty Award" && field("years", "Years of service")}
        </Modal>
      )}
    </div>
  );
}