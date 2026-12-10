// Sample data muna. Galing sa backend ang totoong data mamaya.
const stats = [
  { label: "Pending", value: 5 },
  { label: "Received", value: 3 },
  { label: "Result", value: 0 },
];

const latest = [
  "Service Excellence Award",
  "Outstanding Faculty Employee Award (Teaching) – without Designation",
  "Outstanding Administrative Employee Award (Non-Teaching) – with Designation",
  "Outstanding Administrative Employee Award (Non-Teaching) – without Designation",
  "Gawad Chancellor Award for Excellence in Research",
  "SINAG Award (University Scientist Award)",
];

export default function ApplicantDashboard() {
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
        {latest.map((name) => (
          <div key={name} className="list-row">
            <span>{name}</span>
            <span className="chevron">›</span>
          </div>
        ))}
      </div>
    </div>
  );
}