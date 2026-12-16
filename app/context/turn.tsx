import { useCallback, useEffect, useMemo, useState } from "react";

import { gameBoardId, holeRadius, padding, rows } from "~/constants/game-board";
import { calculateDistance } from "~/utils/calculateGridHolePosition";
import { getMouseCX } from "~/utils/getMouseCX";
import { getWinningCoins } from "~/utils/getWinningCoins";

import { firstPlayerId, firstPlayerValue, playersMap, TurnContext } from "./turn-context";
import type { Coin } from "./types";

export const TurnProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentPlayerId, setCurrentPlayerId] = useState<number>(firstPlayerId);
  const [coins, setCoins] = useState<Coin[]>([]);

  const currentPlayer = useMemo(
    () => playersMap.get(currentPlayerId) || firstPlayerValue,
    [currentPlayerId],
  );

  const endTurn = useCallback(() => {
    setCurrentPlayerId((prevPlayerId) => (prevPlayerId + 1) % playersMap.size);
  }, []);

  const endGame = useCallback((winningCoins: Coin[]) => {
    const winingPositions = winningCoins.map(({ cx, cy, fill }) => `${cx},${cy},${fill}`);
    setCoins((prevCoins) => [
      ...prevCoins.filter(({ cx, cy, fill }) => !winingPositions.includes(`${cx},${cy},${fill}`)),
      ...winningCoins,
    ]);
  }, []);

  useEffect(() => {
    const gameBoard = document.getElementById(gameBoardId);
    if (!gameBoard) return;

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
        won: false,
      };
      setCoins([...coins, newCoin]);
      const currentPlayerCoins = [...coins, newCoin].filter(
        ({ fill }) => currentPlayer.color === fill,
      );
      const winningCoins = getWinningCoins(currentPlayerCoins);
      if (winningCoins) {
        endGame(winningCoins);
        return;
      }
      endTurn();
    };
    gameBoard.addEventListener("click", handelAddCoin);

    return () => {
      gameBoard.removeEventListener("click", handelAddCoin);
    };
  }, [coins, currentPlayer.color, endTurn, endGame]);

  return <TurnContext value={{ currentPlayer, coins }}>{children}</TurnContext>;
};
