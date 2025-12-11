import {
  useState,
  useEffect,
  useRef,
  MouseEventHandler,
  ChangeEventHandler,
} from "react";
import { Card as CardType } from "../../redux/types/card";
import { setActiveCard } from "../../redux/slices/card";
import { useAppDispatch } from "../../redux/store";
import { Breadcrumbs, Card } from "../../components";
import "./index.css";

// Handles Card's CRUD operations
export default function FirstPage() {
  const refs = useRef<Record<string, HTMLDivElement>>({});
  const dispatch = useAppDispatch();
  const [activeCardId, setActiveCardId] = useState<string>();

  // type Cards = Record<string, CardType>
  // type Cards = CardType[]
  // Question (1)
  const cards = [
    {
      id: "1",
      name: "Alvin",
    },
    { id: "2", name: "Pujita" },
    { id: "3", name: "Chris" },
    { id: "4", name: "Maggie" },
  ];

  // SIDE EFFECTS -------------------------------------------------------------

  // Update the active card in global state
  useEffect(() => {
    // Question (9): Update with active card
    dispatch(setActiveCard(cards[0]));
  }, []);

  // Scroll to the active card
  useEffect(() => {
    if (activeCardId) {
      const activeRef = refs.current[activeCardId];
      if (activeRef) {
        activeRef.scrollIntoView({
          behavior: "smooth",
          block: "end",
          inline: "nearest",
        });
      }
    }
  }, [activeCardId]);

  // HANDLERS -----------------------------------------------------------------

  const handleCreateCard = () => {
    // @ts-ignore
    const newCard: CardType = { id: self.crypto.randomUUID(), name: "" };
    // TODO: Question (2): Add a new empty card to a controlled state
  };

  const handleSelectCard: MouseEventHandler<HTMLDivElement> = () => {
    // Question (3): Select a new active card
  };

  const handleNameChange: ChangeEventHandler<HTMLInputElement> = () => {
    // Question (4): Update the name of a card
  };

  const handleDelete: MouseEventHandler<HTMLButtonElement> = () => {
    // Question (5):
    // - Deletes a card
    // - Reset active card if the deleted card was active
  };

  const handleClickPrev = () => {
    // Question (6):
    // - Select previous card from active card
    // - Loop to the end
    // - Default to first card if active card does NOT exists
    if (!activeCardId && cards.length) {
      setActiveCardId(cards[0].id);
    } else {
      const activeIndex = cards.findIndex(({ id }) => id === activeCardId);
      if (activeIndex > -1) {
        const newIndex = activeIndex - 1;

        if (newIndex > -1) {
          setActiveCardId(cards[newIndex].id);
        }
      }
    }
  };

  const handleClickNext = () => {
    // Question (7):
    // - Select next card from active card
    // - Loop to the beginning
    // - Default to first card if active card does NOT exists
    if (!activeCardId && cards.length) {
      setActiveCardId(cards[0].id);
    } else {
      const activeIndex = cards.findIndex(({ id }) => id === activeCardId);
      if (activeIndex > -1) {
        const newIndex = activeIndex + 1;

        if (newIndex < cards.length) {
          setActiveCardId(cards[newIndex].id);
        }
      }
    }
  };

  const handleCarouselClick = () => () => {
    // Bonus Question
    // - A HOF for moving the carousel in some direction
  };

  // METHODS ------------------------------------------------------------------

  const renderControlButtons = () => {
    const disabledPrev = false; // Question (8)
    const disabledNext = false; // Question (8)

    return (
      <>
        <button
          className="secondary"
          onClick={handleClickPrev}
          disabled={disabledPrev}
        >
          Prev
        </button>
        <button className="primary" onClick={handleCreateCard}>
          Create Card
        </button>
        <button
          className="secondary"
          onClick={handleClickNext}
          disabled={disabledNext}
        >
          Next
        </button>
      </>
    );
  };

  const renderCards = () => {
    return cards.map((card) => {
      const { id } = card;
      const props = {
        refs,
        card,
        onDelete: handleDelete,
        onName: handleNameChange,
        onSelect: handleSelectCard,
        isActive: id === activeCardId,
      };

      return <Card {...props} key={id} />;
    });
  };

  // COMPONENT ----------------------------------------------------------------

  return (
    <div className="first-page">
      <Breadcrumbs />
      <h1 className="header">Page #1</h1>
      <div className="buttons">{renderControlButtons()}</div>
      <div className="objects">{renderCards()}</div>
    </div>
  );
}
