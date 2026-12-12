import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { applications, awards, forwardApplication } from "../data/ohrmData.js";

export default function ReviewApplicant() {
  const { id } = useParams();
  const navigate = useNavigate();
  const person = applications.find((a) => a.id === Number(id));
  const [sent, setSent] = useState(person?.status === "Forwarded");
  if (!person) return <div className="card">Applicant not found.</div>;
  const docs = awards.find((a) => a.name === person.award)?.docs || [];

  return (
    <div>
      <button className="btn-outline btn-xs" onClick={() => navigate("/application")}>← Back</button>
      <h3 className="table-title">Review Applicant</h3>
      <div className="card">
        <p className="card-title">{person.name} · {person.position}</p>
        <p className="card-sub">{person.date} · {person.award}</p>
      </div>
      <div className="card">
        <p className="card-title">Documents Submitted</p>
        <table className="data-table">
          <thead><tr><th>Requirement</th><th>File</th><th>Check</th></tr></thead>
          <tbody>
            {docs.map((d) => (
              <tr key={d}><td>{d}</td><td><button className="btn-outline btn-xs" title="Needs the server">View</button></td><td>✓ Complete</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card">
        <p className="card-title">Remarks</p>
        <textarea className="remarks" />
        <button className="btn-gold" disabled={sent} onClick={() => { forwardApplication(person.id); setSent(true); }}>
          {sent ? "✓ Forwarded" : "Forward to Committee"}
        </button>
      </div>
    </div>
  );
}