export type Coin = {
  cx: number;
  cy: number;
  fill: string;
  rowIndex: number;
};

export type Player = {
  name: string;
  color: "var(--rose-400)" | "var(--amber-300)";
};

export type Turn = {
  currentPlayer: Player;
  coins: Coin[];
  gameBoard: HTMLElement | null;
};
