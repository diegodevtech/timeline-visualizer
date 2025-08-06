import { useState } from "react";
import { daysBetween, daysFromStart } from "../utils/dateUtils";

function TimelineItem({ item, zoom }) {
  const [name, setName] = useState(item.name);
  const [editing, setEditing] = useState(false);

  const left = daysFromStart(item.start) * zoom;
  const width = daysBetween(item.start, item.end) * zoom;

  return (
    <div
      className="timeline-item"
      style={{ left: `${left}px`, width: `${width}px` }}
      onDoubleClick={() => setEditing(true)}
    >
      {editing ? (
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setEditing(false)}
          autoFocus
        />
      ) : (
        <span>{name}</span>
      )}
    </div>
  );
}

export default TimelineItem;
