export type Card = {
  id: string;
  name: string;
};

export type CardState = {
  cards: Card[];
  activeCard: Card | undefined;
};
