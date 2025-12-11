import { WritableDraft } from "immer";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CardState, Card } from "../types/card";

const INITIAL_STATE: CardState = {
  cards: [
    { id: "1", name: "Alvin" },
    { id: "2", name: "Pujita" },
    { id: "3", name: "Chris" },
    { id: "4", name: "Maggie" },
  ],
  activeCard: undefined,
};

export const cardSlice = createSlice({
  name: "card",
  initialState: INITIAL_STATE,
  reducers: {
    setActiveCard(
      state: WritableDraft<CardState>,
      action: PayloadAction<Card | undefined>
    ) {
      state.activeCard = action.payload;
    },
    createCard(
      state: WritableDraft<CardState>,
      action: PayloadAction<Card>
    ) {
      // Add new card at the beginning (newest to oldest)
      state.cards.unshift(action.payload);
    },
    updateCard(
      state: WritableDraft<CardState>,
      action: PayloadAction<{ id: string; name: string; }>
    ) {
      const card = state.cards.find((c) => c.id === action.payload.id);
      if (card) {
        card.name = action.payload.name;
      }
    },
    deleteCard(
      state: WritableDraft<CardState>,
      action: PayloadAction<string>
    ) {
      state.cards = state.cards.filter((c) => c.id !== action.payload);
    },
  },
});

export const { setActiveCard, createCard, updateCard, deleteCard } =
  cardSlice.actions;

export default cardSlice.reducer;
