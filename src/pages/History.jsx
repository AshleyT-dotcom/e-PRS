import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { historyItems } from "../data/applicantData.js";

const years = ["All", ...new Set(historyItems.map((h) => h.year))].sort(
  (a, b) => (a === "All" ? -1 : b === "All" ? 1 : b - a)
);

export default function History() {
  const navigate = useNavigate();
  const [result, setResult] = useState("");
  const [year, setYear] = useState("All");

  const shown = historyItems.filter(
    (h) =>
      (!result || h.result === result) && (year === "All" || h.year === year)
  );

  function toggle(name) {
    setResult(result === name ? "" : name);
  }

  return (
    <div>
      <div className="filter-row between">
        <div className="filter-row">
          <button
            type="button"
            className={result === "Qualified" ? "chip-btn on" : "chip-btn"}
            onClick={() => toggle("Qualified")}
          >
            Qualified
          </button>
          <button
            type="button"
            className={result === "Not Qualified" ? "chip-btn on" : "chip-btn"}
            onClick={() => toggle("Not Qualified")}
          >
            Not Qualified
          </button>
        </div>

        <select
          className="year-select"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          aria-label="Filter by year"
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      {shown.length === 0 && (
        <div className="placeholder-card">No history found.</div>
      )}

      <div className="history-list">
        {shown.map((h) => (
          <button
            type="button"
            key={h.id}
            className="history-row"
            onClick={() => navigate(`/applicant/history/${h.id}`)}
          >
            <span>
              <span className="history-title">{h.award}</span>
              <span
                className={h.result === "Qualified" ? "pill pill-q" : "pill pill-nq"}
              >
                {h.result}
              </span>
            </span>
            <span className="history-date">
              {h.date}, {h.time}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}