import { MouseEventHandler, ChangeEventHandler } from "react";
import { Card as CardType } from "../../redux/types/card";
import "./index.css";

type CardProps = {
  refs: React.MutableRefObject<Record<string, HTMLDivElement>>;
  isActive: boolean;
  card: CardType;
  onSelect: MouseEventHandler<HTMLDivElement>;
  onDelete: MouseEventHandler<HTMLButtonElement>;
  onName: ChangeEventHandler<HTMLInputElement>;
};

const Card = ({
  card,
  onSelect,
  onDelete,
  onName,
  refs,
  isActive,
}: CardProps) => {
  return (
    <div
      className="card-container"
      ref={(ref) => {
        if (ref) {
          refs.current[card.id] = ref;
        }
      }}
    >
      <div
        className={`card ${isActive ? "active" : ""}`}
        onClick={onSelect}
        data-id={card.id}
      >
        <div className="id">ID: {card.id}</div>
        <div className="title">
          <div>Name:</div>
          <input
            placeholder={"List Name"}
            onChange={onName}
            value={card.name}
            data-id={card.id}
          />
        </div>
      </div>
      <button className="delete" onClick={onDelete} data-id={card.id}>
        Delete
      </button>
    </div>
  );
};

export default Card;
