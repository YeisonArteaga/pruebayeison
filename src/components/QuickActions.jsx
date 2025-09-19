import React from "react";

const actions = [
  { name: "Analyze", icon: "📊" },
  { name: "Calendar", icon: "📅" },
  { name: "Document", icon: "📄" },
  { name: "Collect", icon: "📌" },
];

export default function QuickActions() {
  return (
    <div className="quick-actions">
      {actions.map((a) => (
        <div className="action" key={a.name}>
          <span className="icon">{a.icon}</span>
          <p>{a.name}</p>
        </div>
      ))}
    </div>
  );
}