import { WritableDraft } from "immer";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CardState, Card } from "../types/card";

const INITIAL_STATE: CardState = {
  activeCard: undefined,
};

export const cardSlice = createSlice({
  name: "card",
  initialState: INITIAL_STATE,
  reducers: {
    setActiveCard(
      state: WritableDraft<CardState>,
      action: PayloadAction<Card>
    ) {
      state.activeCard = action.payload;
    },
  },
});

export const { setActiveCard } = cardSlice.actions;

export default cardSlice.reducer;
