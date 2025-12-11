export type Card = {
  id: string;
  name: string;
};

export type CardState = Partial<{
  activeCard: Card;
}>;
