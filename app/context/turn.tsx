import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { gameBoardId, holeRadius, padding, rows } from "~/constants/game-board";
import { calculateDistance } from "~/utils/calculateGridHolePosition";
import { getMouseCX } from "~/utils/getMouseCX";
import { isWinner } from "~/utils/isWinner";

import { firstPlayerId, firstPlayerValue, playersMap, TurnContext } from "./turn-context";
import type { Coin } from "./types";

export const TurnProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentPlayerId, setCurrentPlayerId] = useState<number>(firstPlayerId);
  const [coins, setCoins] = useState<Coin[]>([]);
  const gameBoardRef = useRef<HTMLElement | null>(null);

  const currentPlayer = useMemo(
    () => playersMap.get(currentPlayerId) || firstPlayerValue,
    [currentPlayerId],
  );

  const endTurn = useCallback(() => {
    setCurrentPlayerId((prevPlayerId) => (prevPlayerId + 1) % playersMap.size);
  }, []);

  useEffect(() => {
    gameBoardRef.current = document.getElementById(gameBoardId);
  }, []);

  useEffect(() => {
    if (!gameBoardRef.current) return;
    const gameBoard = gameBoardRef.current;

    const handelAddCoin = (e: MouseEvent) => {
      const cx = getMouseCX(e, gameBoard);
      if (!cx) return;
      const columnCoins = coins.filter(({ cx: coinCx }) => coinCx === cx);
      if (columnCoins.length >= rows) return;
      const rowIndex = rows - 1 - columnCoins.length;
      const cy = calculateDistance(rowIndex, holeRadius, padding);
      const newCoin: Coin = {
        cx,
        cy,
        fill: currentPlayer.color,
        rowIndex,
      };
      setCoins([...coins, newCoin]);
      const currentPlayerCoins = [...coins, newCoin].filter(
        ({ fill }) => currentPlayer.color === fill,
      );
      isWinner(currentPlayerCoins);
      endTurn();
    };
    gameBoard.addEventListener("click", handelAddCoin);

    return () => {
      gameBoard.removeEventListener("click", handelAddCoin);
    };
  }, [coins, currentPlayer.color, endTurn]);

  return (
    <TurnContext value={{ currentPlayer, coins, gameBoard: gameBoardRef.current }}>
      {children}
    </TurnContext>
  );
};
