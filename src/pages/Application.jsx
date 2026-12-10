import { useNavigate } from "react-router-dom";
import { awards } from "../data/applicantData.js";

export default function Application() {
  const navigate = useNavigate();

  return (
    <div className="list-card">
      <div className="list-head">Award Category</div>
      {awards.map((award) => (
        <button
          key={award.slug}
          type="button"
          className="list-row list-btn"
          onClick={() => navigate(`/applicant/application/${award.slug}`)}
        >
          <span>{award.name}</span>
          <span className="chevron">›</span>
        </button>
      ))}
    </div>
  );
}