import { useState } from "react";
import { notifications } from "../data/applicantData.js";

export default function Notification() {
  const [items, setItems] = useState(notifications);
  const [filter, setFilter] = useState("all");

  const shown = items.filter((item) => {
    if (filter === "read") return item.read;
    if (filter === "unread") return !item.read;
    return true;
  });

  function toggle(name) {
    setFilter(filter === name ? "all" : name);
  }

  function markRead(id) {
    setItems(items.map((i) => (i.id === id ? { ...i, read: true } : i)));
  }

  return (
    <div>
      <div className="filter-row">
        <button
          type="button"
          className={filter === "read" ? "chip-btn read on" : "chip-btn read"}
          onClick={() => toggle("read")}
        >
          Read
        </button>
        <button
          type="button"
          className={filter === "unread" ? "chip-btn unread on" : "chip-btn unread"}
          onClick={() => toggle("unread")}
        >
          Unread
        </button>
      </div>

      {shown.length === 0 && (
        <div className="placeholder-card">No notifications here.</div>
      )}

      <div className="notif-list">
        {shown.map((item) => {
          let cls = "notif notif-read";
          if (item.kind === "info") cls = "notif notif-info";
          else if (!item.read) cls = "notif notif-unread";

          return (
            <button
              type="button"
              key={item.id}
              className={cls}
              onClick={() => markRead(item.id)}
            >
              <span>
                {!item.read && item.kind === "status" ? "• " : ""}
                {item.text}
              </span>
              {item.kind === "info" && (
                <span className="notif-time">
                  {item.date}
                  <br />
                  {item.time}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}