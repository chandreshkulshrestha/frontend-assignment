import { useState } from "react";
import TreeView from "./components/TreeView/TreeView";
import KanbanBoard from "./components/KanbanBoard/KanbanBoard";

function App() {
  const [view, setView] = useState<"tree" | "kanban">("tree");

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setView("tree")}>Tree View</button>
        <button onClick={() => setView("kanban")} style={{ marginLeft: 10 }}>
          Kanban Board
        </button>
      </div>

      {view === "tree" && (
        <>
          <h2>Tree View Assignment</h2>
          <TreeView />
        </>
      )}

      {view === "kanban" && (
        <>
          <h2>Kanban Board Assignment</h2>
          <KanbanBoard />
        </>
      )}
    </div>
  );
}

export default App;
