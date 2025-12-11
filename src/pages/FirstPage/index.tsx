import {
  useState,
  useEffect,
  useRef,
  MouseEventHandler,
  ChangeEventHandler,
} from "react";
import { Card as CardType } from "../../redux/types/card";
import {
  setActiveCard,
  createCard,
  updateCard,
  deleteCard,
} from "../../redux/slices/card";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { selectCards } from "../../redux/selectors/card";
import { Breadcrumbs, Card } from "../../components";
import "./index.css";

// Handles Card's CRUD operations
export default function FirstPage() {
  const refs = useRef<Record<string, HTMLDivElement>>({});
  const dispatch = useAppDispatch();
  const [activeCardId, setActiveCardId] = useState<string>();

  // Question (1): Using Redux for state management
  // Redux is chosen because:
  // - Cards need to persist between routes (FirstPage and SecondPage)
  // - Active card state needs to be shared across components
  // - Redux provides centralized state management with Redux Toolkit
  const cards = useAppSelector(selectCards);

  // SIDE EFFECTS -------------------------------------------------------------

  // Update the active card in global state
  useEffect(() => {
    // Question (9): Update with active card
    const activeCard = cards.find((card) => card.id === activeCardId);
    dispatch(setActiveCard(activeCard));
  }, [activeCardId, cards, dispatch]);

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
    // Question (2): Add a new empty card to a controlled state
    dispatch(createCard(newCard));
    // Set the newly created card as active
    setActiveCardId(newCard.id);
  };

  const handleSelectCard: MouseEventHandler<HTMLDivElement> = (event) => {
    // Question (3): Select a new active card
    const cardId = event.currentTarget.dataset.id;
    if (cardId) {
      setActiveCardId(cardId);
    }
  };

  const handleNameChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    // Question (4): Update the name of a card
    const cardId = event.currentTarget.dataset.id;
    const name = event.currentTarget.value;
    if (cardId) {
      dispatch(updateCard({ id: cardId, name }));
    }
  };

  const handleDelete: MouseEventHandler<HTMLButtonElement> = (event) => {
    // Question (5):
    // - Deletes a card
    // - Reset active card if the deleted card was active
    const cardId = event.currentTarget.dataset.id;
    if (cardId) {
      dispatch(deleteCard(cardId));
      // Reset active card if the deleted card was active
      if (cardId === activeCardId) {
        setActiveCardId(undefined);
      }
    }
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

        if (newIndex >= 0) {
          setActiveCardId(cards[newIndex].id);
        } else {
          // Loop to the end
          setActiveCardId(cards[cards.length - 1].id);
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
        } else {
          // Loop to the beginning
          setActiveCardId(cards[0].id);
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
    // Question (8): Disable buttons when there are no cards
    const disabledPrev = cards.length === 0;
    const disabledNext = cards.length === 0;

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
