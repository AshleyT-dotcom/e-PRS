import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal.jsx";
import { addRecord, archive, awardNames, rankingByAward } from "../data/ohrmData.js";

export default function OhrmRanking() {
  const navigate = useNavigate();
  const [award, setAward] = useState(awardNames[0]);
  const [finals, setFinals] = useState([]);
  const [modal, setModal] = useState("");
  const rows = rankingByAward[award] || [];
  const year = new Date().getFullYear();
  const top = rows[0];
  const sent = archive.some((r) => r.award === award && r.year === year);
  const final = sent || finals.includes(award);

  function send() {
    addRecord({ type: "with", award, name: top.name, position: top.position, year });
    setModal("");
  }

  return (
    <div>
      <p className="rank-title">Ranking · Top 10</p>
      <div className="rank-bar">
        <div className="rank-banner">
          {final && <div className="banner banner-ok">✓ {sent ? "Winner sent to Archive" : "The result is final."}</div>}
        </div>
        <select className="cat-select" value={award} onChange={(e) => setAward(e.target.value)}>
          {awardNames.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div className="table-card">
        <table className="data-table">
          <thead><tr><th>Rank</th><th>Name</th><th>Position</th><th>Final Score</th><th>Note</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name}><td>{i + 1}</td><td>{r.name}</td><td>{r.position}</td><td>{r.score.toFixed(1)}</td><td /></tr>
            ))}
          </tbody>
        </table>
        {!top && <div className="empty-box">No ranking for this award yet.</div>}
      </div>
      {top && (
        <div className="toolbar">
          <button className="btn-gold" disabled={final} onClick={() => setModal("final")}>{final ? "✓ Finalized" : "Finalize Result"}</button>
          <button className="btn-gold" disabled={!final || sent} onClick={() => setModal("send")}>{sent ? "✓ In Archive" : "Send to Archive"}</button>
          {sent && <button className="btn-gold" onClick={() => navigate("/archive")}>View in Archive</button>}
        </div>
      )}
      {modal === "final" && (
        <Modal title="Finalize the result?" ok="Finalize" onOk={() => { setFinals([...finals, award]); setModal(""); }} onClose={() => setModal("")}>
          <p>The ranking will be locked. You cannot change the ranks after this.</p>
        </Modal>
      )}
      {modal === "send" && (
        <Modal title="Send the winner to Archive?" ok="Send to Archive" onOk={send} onClose={() => setModal("")}>
          <p>Winner: {top.name} · {top.score.toFixed(1)} · {year}. Only rank 1 goes to Archive · With Requirements.</p>
        </Modal>
      )}
    </div>
  );
}