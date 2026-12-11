import { useState } from "react";
import { awardNames, rankingByAward } from "../data/committeeData.js";

function arrange(rows, tieScore, decision) {
  if (tieScore === undefined || !decision) return rows;
  const first = rows.findIndex((r) => r.score === tieScore);
  const group = rows.filter((r) => r.score === tieScore);
  const sorted = [
    ...group.filter((r) => r.name === decision.winner),
    ...group.filter((r) => r.name !== decision.winner),
  ];
  return [...rows.slice(0, first), ...sorted, ...rows.slice(first + group.length)];
}

export default function CommitteeRanking() {
  const [award, setAward] = useState(awardNames[0]);
  const [states, setStates] = useState({});
  const [settleOpen, setSettleOpen] = useState(false);
  const [pick, setPick] = useState("");
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState("");
  const [cannotOpen, setCannotOpen] = useState(false);
  const [finalOpen, setFinalOpen] = useState(false);

  const current = states[award] || { decision: null, finalized: false };
  const base = rankingByAward[award] || [];
  const tieRow = base.find((r, i) => i > 0 && r.score === base[i - 1].score);
  const tieScore = tieRow ? tieRow.score : undefined;
  const tied = tieScore === undefined ? [] : base.filter((r) => r.score === tieScore);
  const rows = arrange(base, tieScore, current.decision);
  const tieOpen = tied.length > 1 && !current.decision;

  function update(patch) {
    setStates({ ...states, [award]: { ...current, ...patch } });
  }

  function openSettle() {
    setPick(tied[0].name);
    setReason("");
    setReasonError("");
    setSettleOpen(true);
  }

  function saveDecision() {
    if (!reason.trim()) {
      setReasonError("Please write a reason before you save.");
      return;
    }
    update({ decision: { winner: pick, reason: reason.trim() } });
    setSettleOpen(false);
  }

  function handleFinalize() {
    if (tieOpen) setCannotOpen(true);
    else setFinalOpen(true);
  }

  function confirmFinalize() {
    update({ finalized: true });
    setFinalOpen(false);
  }

  return (
    <div>
      <p className="rank-title">Ranking · Top 10</p>

      <div className="rank-bar">
        <div className="rank-banner">
          {current.finalized && (
            <div className="banner banner-ok">✓ The result is final.</div>
          )}
          {!current.finalized && current.decision && (
            <div className="banner banner-ok">
              ✓ The Committee settled the tie. The result is ready.
            </div>
          )}
          {tieOpen && (
            <div className="banner banner-warn">
              <span>⚠ Tie found at {tieScore}. The Committee decides.</span>
              <button type="button" className="btn-gold btn-xs" onClick={openSettle}>
                Settle Tie
              </button>
            </div>
          )}
        </div>

        <select
          className="cat-select"
          value={award}
          onChange={(e) => setAward(e.target.value)}
          aria-label="Choose award"
        >
          {awardNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <div className="table-card">
        {rows.length === 0 ? (
          <div className="empty-box">
            No ranking for this award yet.
            <br />
            The ranking appears after the applications are scored.
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Position</th>
                <th>Final Score</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.name}>
                  <td>{i + 1}</td>
                  <td>{r.name}</td>
                  <td>{r.position}</td>
                  <td>{r.score.toFixed(1)}</td>
                  <td>
                    {tied.length > 1 && r.score === tieScore &&
                      (current.decision ? (
                        <span className="note-ok">Settled by Committee</span>
                      ) : (
                        <span className="note-tie">Tie · Committee decides</span>
                      ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {rows.length > 0 && (
        <div className="submit-row" style={{ marginTop: 16 }}>
          {current.finalized ? (
            <button type="button" className="btn-outline" disabled>
              ✓ Finalized
            </button>
          ) : (
            <button type="button" className="btn-gold" onClick={handleFinalize}>
              Finalize Result
            </button>
          )}
        </div>
      )}

      {settleOpen && (
        <div className="overlay">
          <div className="modal modal-wide">
            <h3>Settle the tie at {tieScore.toFixed(1)}</h3>
            <p>Choose who the Committee picks as more deserving.</p>

            {tied.map((r) => (
              <button
                key={r.name}
                type="button"
                className={pick === r.name ? "radio-card on" : "radio-card"}
                onClick={() => setPick(r.name)}
              >
                <span className={pick === r.name ? "radio-dot on" : "radio-dot"} />
                <span>
                  <strong>{r.name}</strong>
                  <br />
                  <small>
                    {r.position} · {r.score.toFixed(1)}
                  </small>
                </span>
              </button>
            ))}

            <p className="reason-label">Reason (from the Committee)</p>
            <textarea
              className={reasonError ? "remarks error" : "remarks"}
              placeholder="Write why this applicant is more deserving…"
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setReasonError("");
              }}
            />
            {reasonError && <p className="field-error">{reasonError}</p>}

            <div className="modal-actions" style={{ marginTop: 16 }}>
              <button className="btn-outline" onClick={() => setSettleOpen(false)}>
                Cancel
              </button>
              <button className="btn-gold" onClick={saveDecision}>
                Save Decision
              </button>
            </div>
          </div>
        </div>
      )}

      {cannotOpen && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-icon">!</div>
            <h3>Cannot finalize yet</h3>
            <p>
              {tied.length} applicants are tied at {tieScore.toFixed(1)}.
              <br />
              The Committee must decide the tie first.
            </p>
            <div className="modal-actions">
              <button className="btn-gold" onClick={() => setCannotOpen(false)}>
                Back to Ranking
              </button>
            </div>
          </div>
        </div>
      )}

      {finalOpen && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-icon info">?</div>
            <h3>Finalize the result?</h3>
            <p>
              The ranking will be locked.
              <br />
              You cannot change the ranks after this.
            </p>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setFinalOpen(false)}>
                Cancel
              </button>
              <button className="btn-gold" onClick={confirmFinalize}>
                Finalize
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}