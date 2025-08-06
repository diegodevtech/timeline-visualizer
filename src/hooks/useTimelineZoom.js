import { useState } from "react";

export function useTimelineZoom() {
  const [zoomLevel, setZoomLevel] = useState(10);

  const zoomIn = () => setZoomLevel((z) => Math.min(z + 5, 100));
  const zoomOut = () => setZoomLevel((z) => Math.max(z - 5, 5));

  return { zoomLevel, zoomIn, zoomOut };
}
