import { useState } from "react";
import { ColumnType } from "./types";
import Column from "./Column";
import "./kanban.css";

const KanbanBoard = () => {
  const [columns, setColumns] = useState<ColumnType[]>([
    { id: "todo", title: "Todo", cards: [] },
    { id: "progress", title: "In Progress", cards: [] },
    { id: "done", title: "Done", cards: [] },
  ]);

  // ➕ ADD CARD
  const addCard = (columnId: string) => {
    const title = prompt("Enter card title");
    if (!title) return;

    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: [
                ...col.cards,
                { id: Date.now().toString(), title },
              ],
            }
          : col
      )
    );
  };

  // ❌ DELETE CARD
  const deleteCard = (columnId: string, cardId: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.filter(
                (card) => card.id !== cardId
              ),
            }
          : col
      )
    );
  };

  // ✏️ UPDATE CARD TITLE
  const updateCard = (
    columnId: string,
    cardId: string,
    newTitle: string
  ) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.map((card) =>
                card.id === cardId
                  ? { ...card, title: newTitle }
                  : card
              ),
            }
          : col
      )
    );
  };

  return (
    <div className="board">
      {columns.map((column) => (
        <Column
          key={column.id}
          column={column}
          addCard={addCard}
          deleteCard={deleteCard}
          updateCard={updateCard}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;
