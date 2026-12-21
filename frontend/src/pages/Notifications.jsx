import { useEffect, useState } from "react";
import { Bell, CheckCheck, Trash2, BriefcaseBusiness } from "lucide-react";

function Notifications() {
  const [items, setItems] = useState([]);

  const loadNotifications = () => {
    try {
      setItems(JSON.parse(localStorage.getItem("jobtrack-notifications") || "[]"));
    } catch {
      setItems([]);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const save = (updated) => {
    setItems(updated);
    localStorage.setItem("jobtrack-notifications", JSON.stringify(updated));
  };

  const markAllRead = () => save(items.map(item => ({ ...item, read: true })));

  const clearAll = () => {
    if (window.confirm("Clear all notifications?")) save([]);
  };

  const markRead = (id) => {
    save(items.map(item => item.id === id ? { ...item, read: true } : item));
  };

  return (
    <div className="page-content">
      <div className="page-toolbar">
        <div>
          <h2>Notifications</h2>
          <p>Stay updated on your application activity.</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="secondary-btn" onClick={markAllRead}>
            <CheckCheck size={16} /> Mark all read
          </button>
          <button className="secondary-btn" onClick={clearAll}>
            <Trash2 size={16} /> Clear all
          </button>
        </div>
      </div>

      <section className="content-card">
        {items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><Bell size={25} /></div>
            <h3>No notifications yet</h3>
            <p>Your application activity will appear here.</p>
          </div>
        ) : (
          <div className="notification-list">
            {items.map(item => (
              <div
                className="notification-item"
                key={item.id}
                style={{ opacity: item.read ? 0.65 : 1 }}
              >
                <div className="stat-icon purple">
                  <BriefcaseBusiness size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <strong>{item.title}</strong>
                  <p>{item.message}</p>
                  <small>{item.date}</small>
                </div>
                {!item.read && (
                  <button className="secondary-btn" onClick={() => markRead(item.id)}>
                    Mark read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Notifications;
