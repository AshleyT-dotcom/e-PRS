import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal.jsx";
import { applications, awardNames, period, setPeriod } from "../data/ohrmData.js";

const show = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
function monthAfter(d) {
  if (!d) return "";
  const x = new Date(d);
  x.setMonth(x.getMonth() + 1);
  return x.toISOString().slice(0, 10);
}

export default function OhrmApplication() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(period.open);
  const [modal, setModal] = useState("");
  const [note, setNote] = useState("");
  const [award, setAward] = useState("");
  const [picked, setPicked] = useState(awardNames);
  const [start, setStart] = useState(() => new Date().toISOString().slice(0, 10));
  const [end, setEnd] = useState(() => period.end || monthAfter(new Date().toISOString().slice(0, 10)));
  const [newEnd, setNewEnd] = useState("");
  const rows = applications.filter((a) => !award || a.award === award);

  function done(isOpen, text) {
    setPeriod({ open: isOpen });
    setOpen(isOpen);
    setModal("");
    setNote(text);
  }
  function openNow() {
    setPeriod({ start, end });
    done(true, "Employees were notified.");
  }
  function extend() {
    setPeriod({ end: newEnd });
    setEnd(newEnd);
    done(true, "End date extended.");
  }
  const toggle = (n) => setPicked(picked.includes(n) ? picked.filter((p) => p !== n) : [...picked, n]);

  return (
    <div>
      {note && <div className="toast">✓ {note}</div>}
      <div className={open ? "period on" : "period"}>
        <div>
          <strong>{open ? `Application is open · ${show(period.start)} – ${show(period.end)}` : "Application is closed"}</strong>
          <p>{open ? "You can extend the end date if needed." : "Employees cannot apply now. Click Open Application to start a new period."}</p>
        </div>
        {open ? (
          <span>
            <button className="btn-outline" onClick={() => { setNewEnd(period.end); setModal("extend"); }}>Extend Date</button>{" "}
            <button className="btn-outline" onClick={() => setModal("remind")}>Send Reminder</button>{" "}
            <button className="btn-outline danger" onClick={() => setModal("close")}>Close Application</button>
          </span>
        ) : (
          <button className="btn-gold" onClick={() => setModal("open")}>Open Application</button>
        )}
      </div>

      <div className="toolbar">
        <button className="chip-btn on" onClick={() => setAward("")}>View All</button>
        <select className="cat-select" value={award} onChange={(e) => setAward(e.target.value)}>
          <option value="">Categories</option>
          {awardNames.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead><tr><th>Name</th><th>Position</th><th>Date</th><th>Type of Award</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id}>
                <td>{a.name}</td><td>{a.position}</td><td>{a.date}</td><td>{a.award}</td>
                <td><span className={a.status === "Pending" ? "tag tag-toscore" : "tag tag-scored"}>{a.status}</span></td>
                <td><button className="btn-outline btn-xs" onClick={() => navigate(`/application/${a.id}`)}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <div className="empty-box">No applications found.</div>}
      </div>

      {modal === "open" && (
        <Modal wide title="Open Application" ok="Open and Notify" disabled={!picked.length || !start || end <= start} onOk={openNow} onClose={() => setModal("")}>
          <p>Employees will get a notification in e-PRS.</p>
          <button className="btn-outline btn-xs" onClick={() => setPicked(awardNames)}>Select all</button>
          {awardNames.map((n) => (
            <label key={n} className="pick">
              <input type="checkbox" checked={picked.includes(n)} onChange={() => toggle(n)} /> {n}
            </label>
          ))}
          <label className="pick">Start date <input type="date" value={start} onChange={(e) => { setStart(e.target.value); setEnd(monthAfter(e.target.value)); }} /></label>
          <label className="pick">End date <input type="date" value={end} min={start} onChange={(e) => setEnd(e.target.value)} /></label>
          <textarea className="remarks" defaultValue="Applications for PRAISE Awards are now open. Please send your documents before the deadline." />
        </Modal>
      )}
      {modal === "extend" && (
        <Modal title="Extend the application?" ok="Extend" disabled={!newEnd || newEnd <= period.end} onOk={extend} onClose={() => setModal("")}>
          <p>Choose a later end date.</p>
          <label className="pick">New end date <input type="date" value={newEnd} min={period.end} onChange={(e) => setNewEnd(e.target.value)} /></label>
        </Modal>
      )}
      {modal === "remind" && (
        <Modal title="Send a reminder?" ok="Send Reminder" onOk={() => done(true, "Reminder sent.")} onClose={() => setModal("")}>
          <p>It closes on {show(period.end)}.</p>
        </Modal>
      )}
      {modal === "close" && (
        <Modal title="Close application?" ok="Close" onOk={() => done(false, "Application closed.")} onClose={() => setModal("")}>
          <p>Employees cannot apply after this.</p>
        </Modal>
      )}
    </div>
  );
}