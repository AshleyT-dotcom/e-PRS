import { awardNames } from "../data/ohrmData.js";

const statuses = [["Received", "received"], ["Pending", "pending"], ["Qualified", "qualified"], ["Not Qualified", "notq"]];

export default function OhrmDashboard() {
  return (
    <div className="dash-grid">
      {awardNames.map((name, i) => (
        <div key={name} className="card">
          <p className="card-title">{name}</p>
          <table className="data-table">
            <thead><tr><th>Status</th><th>Count</th></tr></thead>
            <tbody>
              {statuses.map(([label, tone], j) => (
                <tr key={label}>
                  <td><span className={`pill ${tone}`}>{label}</span></td>
                  <td>{(i % 2 ? [6, 3, 5, 2] : [4, 2, 3, 1])[j]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}