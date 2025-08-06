# 🧠 Timeline Visualizer

A responsive, interactive timeline component built with React, ideal for tracking and visualizing temporal events compactly and clearly.

![image.png](public/image-1.png)

![image.png](public/image-3.png)


## 🚀 Features

- 🔄 **Compact lane layout** using intelligent item grouping.
- 🔍 **Zoom in/out** to view the timeline at different scales.
- ✏️ **Inline editing** of item names on double click.
- 🧱 **Modular architecture** with custom hooks and utility layers.
- ⚡ **Code splitting** via React.lazy and Suspense.
- 📱 **Responsive design** for both mobile and desktop.
- 🧠 **Clean design patterns** for testability and reusability.

## 📦 Tech Stack

- **React 18**
- **Custom Hooks**
- **React.lazy / Suspense**
- **Vanilla CSS** with BEM-style class names
- **No timeline libraries** used, full custom implementation


## 🛠️ Setup

```bash
git clone <https://github.com/diegodevtech/timeline-visualizer.git>
cd timeline-visualizer
npm install
npm start
```

Open [http://localhost:1234](http://localhost:5173/) in your browser.

## 📐 Design Decisions

### Compact Lane Rendering

Items are grouped into “lanes” using `assignLanes.js`, a greedy algorithm that avoids overlapping periods. Lanes are rendered vertically stacked, allowing multiple events to fit efficiently.

### Zoom Implementation

A custom hook, `useTimelineZoom`, manages the zoom level (pixels per day). This allows clean separation of logic and UI and is easily extendable for mouse scroll or pinch gestures.

### Edit in Place

Double-clicking a timeline item turns its label into an inline input field. This avoids modals and keeps the experience fluid and fast.


## 🧪 Testing Strategy (If More Time)

With additional time, I would implement the following test strategies:

- **Unit Tests** for utility functions (`daysBetween`, `assignLanes`)
- **Component Tests** using React Testing Library (RTL)
    - Verify correct rendering of lanes and items
    - Assert inline editing works as expected
    - Simulate zoom interactions and validate layout updates
- **End-to-End Tests** using Playwright or Cypress
    - Full rendering and interaction flow testing
    - Responsive behavior validation



## 🔍 What I Like About My Implementation

- The code is **scalable.** It can easily support hundreds of items.
- Fully **testable** and follows separation of concerns.
- It was fun to implement a minimalist timeline without relying on 3rd-party timeline libraries.
- It shows **real-time responsiveness** even on small screens.


## 🔁 What I Would Change

- Add **date ticks/labels** above the timeline for better time context.
- Add **drag-and-drop** support for adjusting time ranges.
- Add Dark mode feature.
- Implement **auto-fit** to zoom to the full range of events.
- Refactor inline editing into a **custom hook** for better reuse and cleaner code.
- More modern design.


## 📚 Inspirations

- Figma-style lane assignment
- GitHub project boards (inline editing)
- Airtable timeline interface
    
    ![image.png](public/image-2.png)
    

## 📎 File Structure

```
src/
├── components/
│   ├── Timeline.jsx
│   ├── TimelineLane.jsx
│   ├── TimelineItem.jsx
│   └── timeline.css
├── hooks/
│   └── useTimelineZoom.js
├── utils/
│   └── dateUtils.js
├── assignLanes.js
├── timelineItems.js
├── index.js
├── index.html
└── app.css
```
