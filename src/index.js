import { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import timelineItems from "./timelineItems";
import "./app.css";

const Timeline = lazy(() => import("./components/Timeline"));

function App() {
  return (
    <main className="app animate-gradient">
      <header>
        <p className="nice-heading animate-gradient">Project Timeline</p>
        <h3>{timelineItems.length} items</h3>
      </header>
      <Suspense fallback={<p>Loading timeline...</p>}>
        <Timeline items={timelineItems} />
      </Suspense>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);