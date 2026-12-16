import { numberOfWinningCoins, stepSize } from "~/constants/game-board";
import type { Coin } from "~/context/types";

type CalculateNextPosition = (cx: number, cy: number, stepSize: number) => string;

type CalculateWiningPositions = {
  left: CalculateNextPosition;
  right: CalculateNextPosition;
  bottom: CalculateNextPosition;
  topRight: CalculateNextPosition;
  topLeft: CalculateNextPosition;
  bottomLeft: CalculateNextPosition;
  bottomRight: CalculateNextPosition;
};

const calculateWiningPositions: CalculateWiningPositions = {
  left: (cx: number, cy: number, stepSize: number) => {
    const nextXPosition = cx + stepSize;
    const nextYPosition = cy;
    return `${nextXPosition},${nextYPosition}`;
  },

  right: (cx: number, cy: number, stepSize: number) => {
    const nextXPosition = cx - stepSize;
    const nextYPosition = cy;
    return `${nextXPosition},${nextYPosition}`;
  },

  bottom: (cx: number, cy: number, stepSize: number) => {
    const nextXPosition = cx;
    const nextYPosition = cy + stepSize;
    return `${nextXPosition},${nextYPosition}`;
  },

  topRight: (cx: number, cy: number, stepSize: number) => {
    const nextXPosition = cx + stepSize;
    const nextYPosition = cy + stepSize;
    return `${nextXPosition},${nextYPosition}`;
  },

  topLeft: (cx: number, cy: number, stepSize: number) => {
    const nextXPosition = cx - stepSize;
    const nextYPosition = cy - stepSize;
    return `${nextXPosition},${nextYPosition}`;
  },

  bottomLeft: (cx: number, cy: number, stepSize: number) => {
    const nextXPosition = cx - stepSize;
    const nextYPosition = cy + stepSize;
    return `${nextXPosition},${nextYPosition}`;
  },

  bottomRight: (cx: number, cy: number, stepSize: number) => {
    const nextXPosition = cx + stepSize;
    const nextYPosition = cy - stepSize;
    return `${nextXPosition},${nextYPosition}`;
  },
};

export const getWinningCoins = (playerCoins: Coin[]) => {
  if (playerCoins.length < numberOfWinningCoins) return;

  const { cx: lastCx, cy: lastCy } = playerCoins[playerCoins.length - 1];
  let winningCoins: Coin[] = [];
  let won: boolean = false;

  for (const calcNextPosition of Object.values(calculateWiningPositions)) {
    const nextPositions: string[] = [];

    for (let i = 0; i < numberOfWinningCoins; i++) {
      const nextPosition = calcNextPosition(lastCx, lastCy, stepSize * i);
      nextPositions.push(nextPosition);
    }
    winningCoins = playerCoins.filter(({ cx, cy }) => nextPositions.includes(`${cx},${cy}`));

    if (winningCoins.length === numberOfWinningCoins) {
      won = true;
      break;
    }
  }

  return won ? winningCoins.map((coin) => ({ ...coin, won: true })) : undefined;
};
