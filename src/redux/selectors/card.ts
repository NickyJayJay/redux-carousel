import { RootState } from "../store";

export const selectCard = (state: RootState) => state.card;

export const selectActiveCard = (state: RootState) =>
  selectCard(state).activeCard;
