export default function Avatar({ name, size = "sm" }) {
  const parts = name.trim().split(" ").filter(Boolean);
  const initials = parts.length
    ? (
        parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")
      ).toUpperCase()
    : "?";

  return <div className={`avatar avatar-${size}`}>{initials}</div>;
}