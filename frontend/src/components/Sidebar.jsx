import { useState } from "react";

const API = "http://localhost:3000";

function Sidebar({ conversations, activeId, onSelect, onNew }) {
  const [hoveredId, setHoveredId] = useState(null);

  const deleteConversation = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this conversation permanently?"
    );
    if (!confirmDelete) return;

    await fetch(`${API}/conversation/${id}`, {
      method: "DELETE",
    });

    // Reload page state (simplest + safe)
    window.location.reload();
  };

  return (
    <div className="sidebar">
      <h2>MediGuide</h2>

      <button className="scan-btn" onClick={onNew}>
        + New Chat
      </button>

      <ul>
        {conversations.map((c) => (
          <li
            key={c._id}
            className={`sidebar-item ${
              c._id === activeId ? "active" : ""
            }`}
            onMouseEnter={() => setHoveredId(c._id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onSelect(c._id)}
          >
            <span className="title">
              {c.title || "Medicine Chat"}
            </span>

            {hoveredId === c._id && (
              <span
                className="delete"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteConversation(c._id);
                }}
              >
                🗑️
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
