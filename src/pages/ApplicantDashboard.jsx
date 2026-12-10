import { useNavigate } from "react-router-dom";
import { latestApplications } from "../data/applicantData.js";

const stats = [
  { label: "Pending", value: 5 },
  { label: "Received", value: 3 },
  { label: "Result", value: 0 },
];

export default function ApplicantDashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="stat-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <p className="stat-label">{s.label}</p>
            <p className="stat-value">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="list-card">
        <div className="list-head">My latest applications</div>
        {latestApplications.map((app) => (
          <button
            key={app.id}
            type="button"
            className="list-row list-btn"
            onClick={() => navigate(`/applicant/dashboard/${app.id}`)}
          >
            <span>{app.award}</span>
            <span className="chevron">›</span>
          </button>
        ))}
      </div>
    </div>
  );
}