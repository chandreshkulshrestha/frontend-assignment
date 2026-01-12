import { useState } from "react";
import { CardType } from "./types";

type Props = {
  card: CardType;
  columnId: string;
  deleteCard: (columnId: string, cardId: string) => void;
  updateCard: (
    columnId: string,
    cardId: string,
    title: string
  ) => void;
};

const Card = ({
  card,
  columnId,
  deleteCard,
  updateCard,
}: Props) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(card.title);

  return (
    <div className="card">
      {editing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => {
            updateCard(columnId, card.id, value);
            setEditing(false);
          }}
          autoFocus
        />
      ) : (
        <span onDoubleClick={() => setEditing(true)}>
          {card.title}
        </span>
      )}

      <button onClick={() => deleteCard(columnId, card.id)}>
        ❌
      </button>
    </div>
  );
};

export default Card;
