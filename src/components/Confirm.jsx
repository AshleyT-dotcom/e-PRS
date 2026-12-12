export default function Confirm({ title, children, yes, onYes, onNo }) {
  return (
    <div className="overlay">
      <div className="modal">
        <h3>{title}</h3>
        <div>{children}</div>
        <div className="modal-actions">
          <button className="btn-outline" onClick={onNo}>Cancel</button>
          <button className="btn-gold" onClick={onYes}>{yes}</button>
        </div>
      </div>
    </div>
  );
}