import { useEffect, useRef, useState } from "react";

// Sample data muna. Galing sa backend ang totoong notifications mamaya.
const sample = {
  ohrm: [
    {
      id: 1,
      title: "New application received",
      text: "M. L. Santos applied for Most Outstanding Faculty – With Designation.",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: 2,
      title: "Committee settled the tie",
      text: "The tie at 91.0 for Most Outstanding Faculty – With Designation was settled.",
      time: "1 hour ago",
      read: false,
    },
    {
      id: 3,
      title: "Application period closing soon",
      text: "Applications close on December 25, 2026.",
      time: "1 day ago",
      read: true,
    },
  ],
  committee: [
    {
      id: 1,
      title: "Applications forwarded",
      text: "HR forwarded 6 applications for Most Outstanding Faculty – With Designation.",
      time: "10 minutes ago",
      read: false,
    },
    {
      id: 2,
      title: "Tie to settle",
      text: "2 applicants are tied at 91.0. The Committee must decide.",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 3,
      title: "Scoring reminder",
      text: "7 applications are waiting for your score.",
      time: "1 day ago",
      read: true,
    },
  ],
};

export default function NotificationBell({ role }) {
  const [items, setItems] = useState(sample[role] || []);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  const unread = items.filter((item) => !item.read).length;

  // Isara ang listahan kapag nag-click sa labas o pinindot ang Esc
  useEffect(() => {
    function handleClick(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  function markRead(id) {
    setItems(items.map((i) => (i.id === id ? { ...i, read: true } : i)));
  }

  function markAllRead() {
    setItems(items.map((i) => ({ ...i, read: true })));
  }

  return (
    <div className="bell-wrap" ref={boxRef}>
      <button
        type="button"
        className="bell-btn"
        aria-label={`Notifications, ${unread} unread`}
        onClick={() => setOpen(!open)}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unread > 0 && <span className="bell-badge">{unread}</span>}
      </button>

      {open && (
        <div className="bell-panel">
          <div className="bell-head">
            <span className="bell-title">Notifications</span>
            {unread > 0 && (
              <button
                type="button"
                className="bell-markall"
                onClick={markAllRead}
              >
                Mark all as read
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="bell-empty">No notifications yet.</div>
          ) : (
            <div className="bell-list">
              {items.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={item.read ? "bell-item" : "bell-item unread"}
                  onClick={() => markRead(item.id)}
                >
                  <span className={item.read ? "bell-dot read" : "bell-dot"} />
                  <span>
                    <span className="bell-item-title">{item.title}</span>
                    <span className="bell-item-text">{item.text}</span>
                    <span className="bell-item-time">{item.time}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}