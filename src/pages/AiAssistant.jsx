import { useState } from "react";
import { applicants, criteria } from "../data/committeeData.js";

const filesInfo = [
  { name: "IPCR standard score", pages: 12 },
  { name: "Accomplishment report", pages: 48 },
  { name: "Certificates", pages: 9 },
  { name: "Supporting documents", pages: 21 },
];

// Sample lang ang resulta. Ang backend ang tatawag sa totoong AI kapag meron na.
const sampleSuggested = [27, 22, 17, 13, 9];
const sampleEvidence = [
  "Accomplishment report, p. 5",
  "Accomplishment report, p. 18",
  "Supporting docs, p. 7",
  "Certificates, p. 2",
  "IPCR standard score, p. 3",
];

const keySteps = [
  ["Open the Claude Console", "Sign in or create an account."],
  ["Add credits", "Go to Billing. You pay only for what you use."],
  ["Create a key", "Go to API Keys, then click Create Key."],
  ["Copy the key", "Save it. It is shown only once."],
  ["Paste it here", "Then click Connect AI."],
];

export default function AiAssistant() {
  const [view, setView] = useState("connect");
  const [connected, setConnected] = useState(false);
  const [status, setStatus] = useState("idle");
  const [keyInput, setKeyInput] = useState("");
  const [masked, setMasked] = useState("");

  const awardList = [...new Set(applicants.map((a) => a.award))];
  const [award, setAward] = useState(awardList[0]);
  const [applicantId, setApplicantId] = useState("");
  const [picked, setPicked] = useState(filesInfo.map(() => true));
  const [phase, setPhase] = useState("idle");
  const [message, setMessage] = useState("");

  const people = applicants.filter((a) => a.award === award);
  const selected = people.find((p) => String(p.id) === applicantId) || people[0];
  const fileCount = picked.filter(Boolean).length;
  const pageCount = filesInfo
    .filter((_, i) => picked[i])
    .reduce((sum, f) => sum + f.pages, 0);
  const suggestedTotal = sampleSuggested.reduce((sum, n) => sum + n, 0);

  async function handleConnect() {
    const key = keyInput.trim();
    setStatus("connecting");
    await new Promise((resolve) => setTimeout(resolve, 700));
    // Pansamantalang pagsusuri lang. Ang backend ang magve-verify ng totoong key.
    if (!key.startsWith("sk-ant-") || key.length < 20) {
      setStatus("failed");
      return;
    }
    setMasked("•".repeat(16) + key.slice(-4));
    setKeyInput("");
    setConnected(true);
    setStatus("idle");
  }

  function handleDisconnect() {
    setConnected(false);
    setMasked("");
    setKeyInput("");
    setStatus("idle");
    setPhase("idle");
    setMessage("");
    setView("connect");
  }

  function handleRun() {
    if (!selected) {
      setMessage("Choose an applicant first.");
      return;
    }
    if (fileCount === 0) {
      setMessage("Choose at least one file.");
      return;
    }
    setMessage("");
    setPhase("running");
    setTimeout(() => setPhase("done"), 1200);
  }

  function togglePick(index) {
    setPicked(picked.map((p, i) => (i === index ? !p : p)));
  }

  if (view === "tool" && connected) {
    return (
      <div>
        <div className="ai-note">
          <span>
            <strong>Optional tool. The AI only gives suggestions. OHRM and the Committee still decide.</strong>
            <small>You can continue all your work in e-PRS even without using the AI Assistant.</small>
          </span>
          <span className="status-line">
            <span className="dot on" /> Connected · Claude
            <button type="button" className="btn-outline btn-xs" onClick={handleDisconnect}>
              Disconnect
            </button>
          </span>
        </div>

        <div className="ai-grid">
          <div className="card">
            <p className="card-title">Select Application</p>

            <p className="card-sub">Award</p>
            <select
              className="select-full"
              value={award}
              onChange={(e) => {
                setAward(e.target.value);
                setApplicantId("");
                setPhase("idle");
              }}
            >
              {awardList.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>

            <p className="card-sub" style={{ marginTop: 14 }}>Applicant</p>
            <select
              className="select-full"
              value={selected ? String(selected.id) : ""}
              onChange={(e) => {
                setApplicantId(e.target.value);
                setPhase("idle");
              }}
            >
              {people.map((p) => (
                <option key={p.id} value={String(p.id)}>
                  {p.name} · {p.position}
                </option>
              ))}
            </select>

            <p className="card-sub" style={{ marginTop: 14 }}>Files for the AI to read</p>
            {filesInfo.map((f, i) => (
              <div key={f.name} className="check-row">
                <label>
                  <input
                    type="checkbox"
                    checked={picked[i]}
                    onChange={() => togglePick(i)}
                  />
                  {f.name}
                </label>
                <span className="card-sub">{f.pages} pages</span>
              </div>
            ))}

            <button
              type="button"
              className="btn-gold btn-wide"
              onClick={handleRun}
              disabled={phase === "running"}
            >
              {phase === "running" ? "Reading files..." : "Run AI Assistant"}
            </button>
            {message && <p className="field-error">{message}</p>}

            <div className="key-warn">
              <strong>The system works fully without this tool.</strong>
              <br />
              Use it only when the files are too long to read.
            </div>
          </div>

          <div className="card">
            <p className="card-title">AI Result (suggestion only)</p>

            {phase === "idle" && (
              <div className="ai-empty">
                <strong>No result yet</strong>
                <br />
                Choose an award, an applicant, and the files.
                <br />
                Then click Run AI Assistant.
              </div>
            )}

            {phase === "running" && <div className="ai-empty">Reading the files…</div>}

            {phase === "done" && (
              <div>
                <div className="ai-summary">
                  <strong>Summary</strong>
                  {fileCount} files read ({pageCount} pages). Strong teaching record and
                  2 research outputs found. Mentorship letters are present. Admin
                  leadership evidence is limited. Please check page 18 of the report.
                </div>

                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Criteria</th>
                      <th>Weight</th>
                      <th>Suggested</th>
                      <th>Evidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {criteria.map((c, i) => (
                      <tr key={c.name}>
                        <td>{c.name}</td>
                        <td>{c.weight}%</td>
                        <td>
                          <strong>{sampleSuggested[i]}</strong>
                        </td>
                        <td>{sampleEvidence[i]}</td>
                      </tr>
                    ))}
                    <tr>
                      <td>
                        <strong>Total (as-if score)</strong>
                      </td>
                      <td>
                        <strong>100%</strong>
                      </td>
                      <td className="total-score">{suggestedTotal}</td>
                      <td />
                    </tr>
                  </tbody>
                </table>

                <div className="ai-actions">
                  <span>Sample data. OHRM can change any score.</span>
                  <span>
                    <button
                      type="button"
                      className="btn-outline btn-xs"
                      onClick={() => setPhase("idle")}
                    >
                      Clear
                    </button>{" "}
                    <button
                      type="button"
                      className="btn-gold btn-xs"
                      onClick={() => setMessage("Saved as a reference. You still decide the score.")}
                    >
                      Use as Reference
                    </button>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ai-connect-grid">
      <div className="card">
        {connected ? (
          <div>
            <div className="status-line">
              <span className="dot on" /> Connected
            </div>
            <p className="card-sub">You can now use the AI Assistant. You can disconnect any time.</p>

            <p className="card-sub">Provider</p>
            <input className="select-full" value="Claude" readOnly />
            <p className="card-sub" style={{ marginTop: 14 }}>Access key</p>
            <input className="select-full" value={masked} readOnly />

            <div className="submit-row" style={{ marginTop: 16 }}>
              <button type="button" className="btn-gold" onClick={() => setView("tool")}>
                Open AI Assistant
              </button>
              <button type="button" className="btn-outline" onClick={handleDisconnect}>
                Disconnect
              </button>
            </div>
            <p className="table-foot">Disconnecting removes the key. All other e-PRS work stays the same.</p>
          </div>
        ) : (
          <div>
            <div className="status-line">
              <span className={status === "failed" ? "dot bad" : "dot"} />
              {status === "failed" ? "Connection failed" : "Not connected"}
            </div>
            <p className="card-sub">
              Optional. Connect your own AI account any time. Everything else in e-PRS works without it.
            </p>

            <p className="card-sub">Provider</p>
            <select className="select-full" defaultValue="Claude">
              <option>Claude</option>
            </select>

            <p className="card-sub" style={{ marginTop: 14 }}>Access key</p>
            <input
              type="password"
              autoComplete="off"
              className={status === "failed" ? "select-full error" : "select-full"}
              placeholder="Paste your key"
              value={keyInput}
              onChange={(e) => {
                setKeyInput(e.target.value);
                setStatus("idle");
              }}
            />

            {status === "failed" && (
              <p className="field-error">
                This key did not work. Check that you copied the whole key and that your account has credits.
              </p>
            )}

            <button
              type="button"
              className="btn-blue"
              style={{ marginTop: 16 }}
              onClick={handleConnect}
              disabled={!keyInput.trim() || status === "connecting"}
            >
              {status === "connecting" ? "Connecting..." : status === "failed" ? "Try again" : "Connect AI"}
            </button>

            <div className="key-warn">Keep your key private. e-PRS hides it after you connect.</div>
          </div>
        )}
      </div>

      <div className="card">
        <p className="card-title">How to get an access key</p>
        <ol className="steps">
          {keySteps.map(([title, text], i) => (
            <li key={title}>
              <span className="step-num">{i + 1}</span>
              <span>
                <b>{title}</b>
                {text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}