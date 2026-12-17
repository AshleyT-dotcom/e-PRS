import { useEffect, useState } from "react";

export function useToast(initial = "") {
  const [message, setMessage] = useState(initial);

  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => setMessage(""), 2500);
    return () => clearTimeout(timer);
  }, [message]);

  return [message, setMessage];
}

export default function Toast({ message }) {
  if (!message) return null;
  return <div className="toast">✓ {message}</div>;
}