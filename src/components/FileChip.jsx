export default function FileChip({ name, onRemove }) {
  const ext = name.split(".").pop().toLowerCase();
  const isImage = ["jpg", "jpeg", "png"].includes(ext);

  return (
    <div className="file-chip">
      <span className={isImage ? "file-icon img" : "file-icon doc"}>
        {isImage ? "IMG" : ext.toUpperCase().slice(0, 3)}
      </span>
      <span className="file-name">{name}</span>
      {onRemove && (
        <button
          type="button"
          className="file-x"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
        >
          ×
        </button>
      )}
    </div>
  );
}