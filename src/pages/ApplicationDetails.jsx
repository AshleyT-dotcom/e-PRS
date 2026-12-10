import { useNavigate, useParams } from "react-router-dom";
import FileChip from "../components/FileChip.jsx";
import {
  awards,
  defaultRequirements,
  historyItems,
  latestApplications,
} from "../data/applicantData.js";

const pillClass = {
  Pending: "pill pill-pending",
  Received: "pill pill-received",
  Qualified: "pill pill-q",
  "Not Qualified": "pill pill-nq",
};
const sampleFiles = ["Image.jpg", "File.pdf"];

export default function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item =
    latestApplications.find((a) => a.id === id) ||
    historyItems.find((h) => h.id === id);

  if (!item) {
    return (
      <div className="placeholder-card">
        <h2>Application not found</h2>
        <button
          type="button"
          className="btn-outline btn-small"
          onClick={() => navigate(-1)}
        >
          ‹ Back
        </button>
      </div>
    );
  }

  const status = item.status || item.result;
  const award = awards.find((a) => a.name === item.award);
  const requirements = award ? award.requirements : defaultRequirements;

  return (
    <div>
      <button
        type="button"
        className="btn-outline btn-back"
        onClick={() => navigate(-1)}
      >
        ‹ Back
      </button>

      <div className="upload-grid">
        <div className="panel">
          <span className="req-banner">Documents uploaded</span>
          {requirements.map((text, i) => (
            <div className="req" key={text}>
              <div className="req-row">
                <p className="req-label">{text}</p>
                <span className="req-star">*</span>
              </div>
              <p className="req-hint">
                Upload up to 5 supported files. Max 100 MB per file.
              </p>
              <div className="file-box">
                <FileChip name={sampleFiles[i % 2]} />
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="panel info-card">
            <p>
              <strong>Award Selected:</strong> {item.award}
            </p>
            <p>
              <strong>Date:</strong> {item.date}
            </p>
            <p>
              <strong>Time:</strong> {item.time}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span className={pillClass[status]}>{status}</span>
            </p>
          </div>

          <div className="notice">
            Data privacy notice: your files are used only for the reward
            process (RA 10173).
          </div>

          <label className="agree">
            <input type="checkbox" checked disabled />I have read and accept the
            data privacy notice.
          </label>
        </div>
      </div>
    </div>
  );
}