import TimelineLane from "./TimelineLane";
import { useTimelineZoom } from "../hooks/useTimelineZoom";
import "./timeline.css";
import { assignLanes } from "../assignLanes";

function Timeline({ items }) {
  const lanes = assignLanes(items);
  const { zoomLevel, zoomIn, zoomOut } = useTimelineZoom();

  return (
    <section className="timeline-container">
      <div className="zoom-controls">
        <button onClick={zoomOut}>-</button>
        <span>Zoom: {zoomLevel}x</span>
        <button onClick={zoomIn}>+</button>
      </div>
      <div className="timeline">
        {lanes.map((lane, idx) => (
          <TimelineLane key={idx} items={lane} zoom={zoomLevel} />
        ))}
      </div>
    </section>
  );
}

export default Timeline;
