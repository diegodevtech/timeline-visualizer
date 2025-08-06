import TimelineItem from "./TimelineItem";

function TimelineLane({ items, zoom }) {
  return (
    <div className="timeline-lane">
      {items.map((item) => (
        <TimelineItem key={item.id} item={item} zoom={zoom} />
      ))}
    </div>
  );
}

export default TimelineLane;
