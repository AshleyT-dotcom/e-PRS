import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { applicants, awardNames } from "../data/committeeData.js";

const tabs = ["All", "To Score", "Scored"];

export default function ForEvaluation() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState("All");
  const award = params.get("award") || "";

  const shown = applicants.filter(
    (a) => (tab === "All" || a.status === tab) && (!award || a.award === award)
  );

  function handleAward(e) {
    const value = e.target.value;
    if (value) setParams({ award: value });
    else setParams({});
  }

  let footer = "";
  if (tab === "To Score") {
    footer = `Showing ${shown.length} applications waiting for your score.`;
  } else if (tab === "Scored") {
    footer = `Showing ${shown.length} applications you already scored.`;
  }

  return (
    <div>
      <div className="filter-row between">
        <div className="filter-row tabs">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              className={tab === t ? "chip-btn on" : "chip-btn"}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <select
          className="cat-select"
          value={award}
          onChange={handleAward}
          aria-label="Filter by award"
        >
          <option value="">Categories</option>
          {awardNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <div className="table-card">
        {shown.length === 0 ? (
          <div className="empty-box">No applications here.</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Position</th>
                <th>Type of Award</th>
                <th>Date Forwarded</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((a) => (
                <tr key={a.id}>
                  <td>{a.name}</td>
                  <td>{a.position}</td>
                  <td>{a.award}</td>
                  <td>{a.date}</td>
                  <td>
                    <span
                      className={
                        a.status === "To Score" ? "tag tag-toscore" : "tag tag-scored"
                      }
                    >
                      {a.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={
                        a.status === "To Score"
                          ? "btn-gold btn-xs"
                          : "btn-outline btn-xs"
                      }
                      onClick={() => navigate(`/committee/for-evaluation/${a.id}`)}
                    >
                      {a.status === "To Score" ? "Evaluate" : "View"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {footer && <p className="table-foot">{footer}</p>}
      </div>
    </div>
  );
}