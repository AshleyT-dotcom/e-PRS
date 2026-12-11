import { useNavigate } from "react-router-dom";

const rows = [
  { award: "Most Outstanding Faculty – With Designation", forwarded: 6, scored: 4 },
  { award: "Most Outstanding Administrative – With Designation", forwarded: 5, scored: 3 },
  { award: "Service Excellence Award", forwarded: 4, scored: 2 },
  { award: "Gawad Chancellor – Research", forwarded: 3, scored: 2 },
];

export default function CommitteeDashboard() {
  const navigate = useNavigate();
  const forwarded = rows.reduce((sum, r) => sum + r.forwarded, 0);
  const scored = rows.reduce((sum, r) => sum + r.scored, 0);
  const waiting = forwarded - scored;
  const ties = 2;

  const cards = [
    { label: "Forwarded to Committee", value: forwarded, note: "Sent by HR", tone: "tone-navy" },
    { label: "Scored by you", value: scored, note: "Submitted", tone: "tone-blue" },
    { label: "Waiting for your score", value: waiting, note: "Please score these", tone: "tone-gold" },
    { label: "Ties to settle", value: ties, note: "Committee decides", tone: "tone-red" },
  ];

  return (
    <div>
      <div className="stat4">
        {cards.map((c) => (
          <div key={c.label} className="stat-mini">
            <p className="label">{c.label}</p>
            <p className={`value ${c.tone}`}>{c.value}</p>
            <p className="note">{c.note}</p>
          </div>
        ))}
      </div>

      <div className="table-card">
        <h3 className="table-title">Awards for evaluation</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Award</th>
              <th>Forwarded</th>
              <th>Scored</th>
              <th>Waiting</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.award}>
                <td>{r.award}</td>
                <td>{r.forwarded}</td>
                <td>{r.scored}</td>
                <td className="waiting">{r.forwarded - r.scored}</td>
                <td>
                  <button
                    type="button"
                    className="btn-outline btn-xs"
                    onClick={() =>
                      navigate(
                        `/committee/for-evaluation?award=${encodeURIComponent(r.award)}`
                      )
                    }
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}