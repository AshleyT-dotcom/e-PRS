import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FileChip from "../components/FileChip.jsx";
import { awards } from "../data/applicantData.js";

const MAX_FILES = 5;
const MAX_BYTES = 100 * 1024 * 1024;
const OK_TYPES = ["pdf", "jpg", "jpeg", "png", "doc", "docx"];

function extOf(name) {
  return name.split(".").pop().toLowerCase();
}

export default function ApplicationForm() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const award = awards.find((a) => a.slug === slug);

  const inputs = useRef({});
  const [files, setFiles] = useState({});
  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false);
  const [banner, setBanner] = useState("");
  const [failed, setFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [now] = useState(() => new Date());

  if (!award) {
    return (
      <div className="placeholder-card">
        <h2>Award not found</h2>
        <button
          type="button"
          className="btn-outline btn-small"
          onClick={() => navigate("/applicant/application")}
        >
          ‹ Back
        </button>
      </div>
    );
  }

  const dateText = now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timeText = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  function handlePick(index, e) {
    const picked = Array.from(e.target.files);
    e.target.value = "";
    const current = files[index] || [];
    const added = [];
    let message = "";

    for (const f of picked) {
      if (!OK_TYPES.includes(extOf(f.name))) {
        message = `${f.name}: file type is not supported.`;
        continue;
      }
      if (f.size > MAX_BYTES) {
        message = `${f.name}: file is bigger than 100 MB.`;
        continue;
      }
      if (current.length + added.length >= MAX_FILES) {
        message = "You can upload up to 5 files only.";
        break;
      }
      added.push(f);
    }

    setFiles({ ...files, [index]: [...current, ...added] });
    setErrors({ ...errors, [index]: message });
  }

  function removeFile(index, fileIndex) {
    const next = (files[index] || []).filter((_, n) => n !== fileIndex);
    setFiles({ ...files, [index]: next });
    setErrors({ ...errors, [index]: "" });
  }

  async function sendApplication() {
    setSubmitting(true);
    try {
      if (!navigator.onLine) throw new Error("offline");
      // Pansamantala lang. Ang totoong pagpapadala sa backend ang ilalagay mamaya.
      await new Promise((resolve) => setTimeout(resolve, 800));
      navigate("/applicant/dashboard");
    } catch {
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  }

  function handleSubmit() {
    const missing = {};
    award.requirements.forEach((_, i) => {
      if (!(files[i] && files[i].length > 0)) {
        missing[i] = "Please upload at least one file.";
      }
    });
    const hasFileErrors = Object.values(errors).some(Boolean);

    if (hasFileErrors) {
      setBanner("Some files can't be uploaded. Please fix them.");
      return;
    }
    if (Object.keys(missing).length > 0) {
      setErrors({ ...errors, ...missing });
      setBanner("Please fix the highlighted items to continue.");
      return;
    }
    if (!agreed) {
      setBanner("Please accept the data privacy notice to continue.");
      return;
    }
    setBanner("");
    sendApplication();
  }

  return (
    <div className="upload-grid">
      <div className="panel">
        <span className={banner ? "req-banner error" : "req-banner"}>
          {banner || "Please upload required documents"}
        </span>

        {award.requirements.map((text, i) => {
          const list = files[i] || [];
          return (
            <div className="req" key={text}>
              <div className="req-row">
                <p className="req-label">{text}</p>
                <span className="req-star">*</span>
              </div>
              <p className="req-hint">
                Upload up to 5 supported files. Max 100 MB per file.
              </p>

              <div className="req-upload">
                <button
                  type="button"
                  className="btn-add"
                  onClick={() => inputs.current[i].click()}
                >
                  ⬆ Add file
                </button>
                <input
                  type="file"
                  multiple
                  hidden
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  ref={(el) => {
                    inputs.current[i] = el;
                  }}
                  onChange={(e) => handlePick(i, e)}
                />
                <div className={errors[i] ? "file-box error" : "file-box"}>
                  {list.length === 0 ? (
                    <span className="file-empty">No file chosen</span>
                  ) : (
                    list.map((f, n) => (
                      <FileChip
                        key={`${f.name}-${n}`}
                        name={f.name}
                        onRemove={() => removeFile(i, n)}
                      />
                    ))
                  )}
                </div>
              </div>
              {errors[i] && <p className="field-error">{errors[i]}</p>}
            </div>
          );
        })}
      </div>

      <div>
        <div className="panel info-card">
          <p>
            <strong>Award Selected:</strong> {award.name}
          </p>
          <p>
            <strong>Date:</strong> {dateText}
          </p>
          <p>
            <strong>Time:</strong> {timeText}
          </p>
        </div>

        <div className="notice">
          Data privacy notice: your files are used only for the reward process
          (RA 10173).
        </div>

        <label className="agree">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          I have read and accept the data privacy notice.
        </label>

        <button
          type="button"
          className="btn-submit"
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </div>

      {failed && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-icon">!</div>
            <h3>Submission failed</h3>
            <p>
              We couldn't submit your application.
              <br />
              Please check your connection and try again.
            </p>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setFailed(false)}>
                Cancel
              </button>
              <button
                className="btn-gold"
                onClick={() => {
                  setFailed(false);
                  sendApplication();
                }}
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}