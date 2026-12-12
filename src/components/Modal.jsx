export default function Modal({ title, ok, onOk, onClose, wide, disabled, children }) {
  return (
    <div className="overlay">
      <div className={wide ? "modal modal-form" : "modal"}>
        {!wide && <div className="modal-icon info">?</div>}
        <h3>{title}</h3>
        {children}
        <div className="modal-actions">
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-gold" onClick={onOk} disabled={disabled}>{ok}</button>
        </div>
      </div>
    </div>
  );
}