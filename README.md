# Front-End Developer Assignment

A small React + TypeScript project implementing two independent components: a Tree View and a Kanban Board. Focus is on clean component design, recursive data handling, and maintainable state management.

## Table of Contents
- [Overview](#overview)
- [Features](#features)
  - [Tree View](#tree-view)
  - [Kanban Board](#kanban-board)
- [Technical Details](#technical-details)
- [Project Structure](#project-structure)
- [How to Run](#how-to-run)
- [Design Decisions](#design-decisions)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Overview

This repository contains solutions for a front-end assignment implemented with React and TypeScript. Both components are designed to be reusable and independent so they can be extracted or extended easily.

## Features

### Tree View
- Objective: Build a hierarchical tree component similar to a file explorer.
- Implemented:
  - Expand / collapse nodes with dynamic icon.
  - Recursive rendering of nodes.
  - Add child nodes (prompt for name).
  - Delete nodes and their entire subtree (with confirmation).
  - Inline edit of node name (double-click / edit mode).
  - Lazy loading simulation: child nodes fetched on expand (simulated with `setTimeout`).
  - Clean, minimal CSS for visual hierarchy and action icons.

> Partially implemented / Not implemented: Drag & drop for reordering/moving nodes.

### Kanban Board
- Objective: Create a Kanban board with default columns: Todo, In Progress, Done.
- Implemented:
  - Add cards to any column (prompt for title).
  - Delete individual cards.
  - Inline edit card title (double-click and save on blur).
  - Responsive layout (columns stack on small screens).
  - Simple, modern CSS styling with hover effects.

> Partially implemented / Not implemented: Drag & drop for moving cards across columns.

---

## Technical Details
- Framework: React
- Language: TypeScript
- State management: React `useState`
- Architecture:
  - TreeView (state + logic) → TreeNode (presentational)
  - KanbanBoard → Column → Card
- No external UI libraries used (keeps the implementation minimal and portable).

## Project Structure

```
src/
 ├─ components/
 │   ├─ TreeView/
 │   │   ├─ TreeView.tsx
 │   │   ├─ TreeNode.tsx
 │   │   ├─ types.ts
 │   │   ├─ mockData.ts
 │   │   └─ treeView.css
 │   └─ KanbanBoard/
 │       ├─ KanbanBoard.tsx
 │       ├─ Column.tsx
 │       ├─ Card.tsx
 │       ├─ types.ts
 │       └─ kanban.css
 ├─ App.tsx
 └─ index.tsx
```

---

## How to Run

Prerequisites: Node.js (v12+), npm or yarn.

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm start
```

Open your browser at: http://localhost:3000

3. Build for production

```bash
npm run build
```

---

## Design Decisions
- State is lifted to parent components (`TreeView`, `KanbanBoard`) to simplify updates and keep children presentational and reusable.
- Recursive helper functions are used for immutably adding/removing nodes at any depth in the tree.
- Minimal styling avoids heavy dependencies and makes the components easy to adapt.

## Future Improvements
- Add drag & drop with `@dnd-kit/core` or `react-beautiful-dnd` for richer interactions.
- Persist data using localStorage or a backend API.
- Add keyboard accessibility and ARIA support.
- Improve animations and UI polish.

---

## Author
Chandresh Kulshrestha
Front-End / Full-Stack Developer — React • TypeScript • JavaScript

---

## License
MIT