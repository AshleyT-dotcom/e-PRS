import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  finalizeRanking,
  getRankingState,
  rankingByAward,
  sendWinnerToArchive,
  withReqAwards,
} from "../data/requirementsData.js";

export default function OhrmRanking() {
  const navigate = useNavigate();
  const [award, setAward] = useState(withReqAwards[0] ? withReqAwards[0].name : "");
  const [, refresh] = useState(0);
  const [modal, setModal] = useState("");

  const rows = rankingByAward[award] || [];
  const state = getRankingState(award);
  const winner = rows[0];
  const year = String(new Date().getFullYear());

  function bump() {
    refresh((n) => n + 1);
  }

  function handleFinalize() {
    finalizeRanking(award);
    setModal("");
    bump();
  }

  function handleSend() {
    sendWinnerToArchive(award, year);
    setModal("");
    bump();
  }

  let banner = "";
  if (state.archived) banner = "✓ Winner sent to Archive";
  else if (state.finalized) banner = "✓ The result is final.";

  return (
    <div>
      <p className="rank-title">Ranking · Top 10</p>

      <div className="rank-bar">
        <div className="rank-banner">
          {banner && <div className="banner banner-ok">{banner}</div>}
        </div>

        <select
          className="rank-select"
          value={award}
          onChange={(e) => setAward(e.target.value)}
          aria-label="Choose award"
        >
          {withReqAwards.map((a) => (
            <option key={a.id} value={a.name}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      <div className="table-card">
        {rows.length === 0 ? (
          <div className="empty-box">
            No ranking for this award yet.
            <br />
            The ranking appears after the Committee scores the applications.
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
                  <td />
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {rows.length > 0 && (
        <div className="submit-row" style={{ marginTop: 16 }}>
          {state.finalized ? (
            <button type="button" className="btn-soft" disabled>
              ✓ Finalized
            </button>
          ) : (
            <button type="button" className="btn-gold" onClick={() => setModal("finalize")}>
              Finalize Result
            </button>
          )}

          {state.archived ? (
            <>
              <button type="button" className="btn-soft" disabled>
                ✓ In Archive
              </button>
              <button type="button" className="btn-gold" onClick={() => navigate("/archive")}>
                View in Archive
              </button>
            </>
          ) : state.finalized ? (
            <button type="button" className="btn-gold" onClick={() => setModal("send")}>
              Send to Archive
            </button>
          ) : (
            <button type="button" className="btn-grey" disabled>
              Send to Archive
            </button>
          )}
        </div>
      )}

      {modal === "finalize" && (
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
              <button className="btn-outline" onClick={() => setModal("")}>
                Cancel
              </button>
              <button className="btn-gold" onClick={handleFinalize}>
                Finalize
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "send" && winner && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-icon info">?</div>
            <h3>Send the winner to Archive?</h3>
            <p>
              Winner: {winner.name} · {winner.score.toFixed(1)} · {year}
              <br />
              Only rank 1 goes to Archive · With Requirements.
            </p>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setModal("")}>
                Cancel
              </button>
              <button className="btn-gold" onClick={handleSend}>
                Send to Archive
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}