import { createContext, use } from "react";

import type { Player, Turn } from "./types";

export const playersMap = new Map<number, Player>([
  [0, { name: "Player 1", color: "var(--rose-400)" }],
  [1, { name: "Player 2", color: "var(--amber-300)" }],
]);

const firstPlayer = playersMap.entries().next();

if (firstPlayer.done) {
  throw new Error("A game needs at least one player.");
}

export const firstPlayerId = firstPlayer.value[0];
export const firstPlayerValue = firstPlayer.value[1];

const defaultContextValue: Turn = {
  currentPlayer: firstPlayerValue,
  coins: [],
  gameBoard: null,
};

export const TurnContext = createContext<Turn>(defaultContextValue);

export const useTurnContext = () => {
  return use(TurnContext);
};
