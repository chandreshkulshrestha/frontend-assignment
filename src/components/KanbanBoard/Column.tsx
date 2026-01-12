import { ColumnType } from "./types";
import Card from "./Card";

type Props = {
  column: ColumnType;
  addCard: (columnId: string) => void;
  deleteCard: (columnId: string, cardId: string) => void;
  updateCard: (
    columnId: string,
    cardId: string,
    title: string
  ) => void;
};

const Column = ({
  column,
  addCard,
  deleteCard,
  updateCard,
}: Props) => {
  return (
    <div className="column">
      <h3>{column.title}</h3>

      <button onClick={() => addCard(column.id)}>
        + Add Card
      </button>

      {column.cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          columnId={column.id}
          deleteCard={deleteCard}
          updateCard={updateCard}
        />
      ))}
    </div>
  );
};

export default Column;
