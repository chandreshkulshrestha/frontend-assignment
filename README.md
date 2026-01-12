# Tree View Component

## Objective

Build a fully functional Tree View component similar to a file explorer or other hierarchical structures.

---

## Features Implemented

1. Expand / Collapse Nodes
   - Parent nodes can be expanded or collapsed.
   - Expand icon changes dynamically based on state.
   - Recursive rendering of tree nodes.

2. Add New Node
   - Users can add child nodes to any parent node.
   - Node name is entered via a prompt.
   - New node is added at the correct hierarchy level.

3. Remove Node
   - Any node can be deleted.
   - Deleting a node removes its entire subtree.
   - Confirmation is shown before deletion.
   - Implemented using recursive tree traversal with lifted state.

4. Edit Node Name
   - Node name can be edited inline.
   - Double-click interaction (or edit mode) supported.

5. Lazy Loading
   - Child nodes are loaded only when a parent is expanded.
   - Async behavior simulated using `setTimeout`.
   - Loading indicator shown during fetch.

6. Clean & Improved UI
   - Card-based layout for nodes.
   - Visual hierarchy with indentation and connectors.
   - Hover effects and action icons.
   - Minimal CSS without heavy UI libraries.

> ⚠️ Partially implemented / Not implemented
>
> - Drag & Drop support for reordering or moving nodes across parents is not implemented (reason: time constraints). The data structure and state management are designed to support this enhancement in the future.

---

## Technical Details

- Framework: React
- Language: TypeScript
- State management: React `useState`
- Architecture: `TreeView` (owns state & logic) → `TreeNode` (presentation + callbacks)
- Data model: Recursive tree structure using TypeScript interfaces
- Libraries: None (except React)


## Project Structure

```
src/
 ├─ components/
 │   └─ TreeView/
 │       ├─ TreeView.tsx
 │       ├─ TreeNode.tsx
 │       ├─ types.ts
 │       ├─ mockData.ts
 │       └─ treeView.css
 ├─ App.tsx
 └─ index.tsx
```

---

## How to run the project

Prerequisites: Node.js (12+) and npm or yarn.

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm start
```

Open your browser at: http://localhost:3000

3. Build for production

```bash
npm run build
```

---

## Usage

- Click the triangle icon to expand/collapse a node.
- Click ➕ on a node to add a child (you will be prompted for the name).
- Click 🗑 on a node to delete the node and its children (a confirmation dialog appears).
- Double-click (or use edit mode) to rename a node inline.

---

## Design decisions

- Tree state is lifted to `TreeView` to make recursive add/delete operations straightforward and to keep `TreeNode` reusable and focused on presentation.
- Recursive helper functions are used to immutably add and remove nodes at any depth.
- UI focuses on clarity and simplicity; minimal CSS was used so the component is easy to adapt.

---

## Future improvements

- Add drag & drop using `@dnd-kit/core` or `react-beautiful-dnd` for reordering and moving nodes.
- Persist tree state to a backend or localStorage.
- Add keyboard accessibility and ARIA attributes.
- Improve animations, transitions, and visual polish.

---

## Contributing

Contributions, issues, and feature requests are welcome. Feel free to open a PR.

---

## License

MIT
