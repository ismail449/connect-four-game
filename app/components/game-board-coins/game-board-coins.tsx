import { useEffect, useState } from "react";

import HitSound from "~/assets/audio/hit sound.mp3";
import { holeRadius, padding, rows } from "~/constants/game-board";
import { useTurnContext } from "~/context/turn";
import { calculateDistance } from "~/utils/calculateGridHolePosition";
import { getMouseCX } from "~/utils/getMouseCX";
import { playSound } from "~/utils/playSound";

import styles from "./game-board-coins.module.css";

type Coin = {
  cx: number;
  cy: number;
  fill: string;
  rowIndex: number;
};

type Props = {
  boardContainerRef: React.RefObject<HTMLElement | null>;
};

export const GameBoarCoins = ({ boardContainerRef }: Props) => {
  const [coins, setCoins] = useState<Coin[]>([]);
  const { getCurrentPlayer, switchTurn } = useTurnContext();
  const { color } = getCurrentPlayer();

  useEffect(() => {
    if (!boardContainerRef.current) return;
    const boardContainer = boardContainerRef.current;

    const handelAddCoin = (e: MouseEvent) => {
      const cx = getMouseCX(e, boardContainer);
      if (!cx) return;
      const columnCoins = coins.filter(({ cx: coinCx }) => coinCx === cx);
      if (columnCoins.length >= rows) return;
      const rowIndex = rows - 1 - columnCoins.length;
      const cy = calculateDistance(rowIndex, holeRadius, padding);
      const newCoin: Coin = {
        cx,
        cy,
        fill: color,
        rowIndex,
      };
      setCoins([...coins, newCoin]);
      switchTurn();
    };
    boardContainer.addEventListener("click", handelAddCoin);

    return () => {
      boardContainer.removeEventListener("click", handelAddCoin);
    };
  }, [boardContainerRef, coins, color, switchTurn]);

  const onFallAnimationStart = (duration: number, volume: number) => {
    const soundPlayProperties = [
      { duration: duration * (69 / 100), volume },
      { duration, volume: volume / 2 },
    ];
    for (const prop of soundPlayProperties) {
      setTimeout(() => playSound(HitSound, prop.volume), prop.duration);
    }
  };

  return (
    <>
      <filter id="blurMe">
        <feOffset in="SourceAlpha" dy="5" result="shiftedInner" />
        <feComposite in="SourceAlpha" in2="shiftedInner" operator="out" result="inset" />
        <feComposite in="inset" operator="arithmetic" k2="0.7" result="softInset" />
        <feComposite in="softInset" in2="SourceGraphic" operator="over" />
      </filter>
      {coins.map(({ cx, cy, fill, rowIndex }) => {
        const fallDuration = (rowIndex + 1) * 100;
        const fallVolume = rowIndex / (rows - 1);
        return (
          <circle
            onAnimationStart={() => onFallAnimationStart(fallDuration, fallVolume)}
            style={
              {
                "--landing-y": cy,
                "--re-bounce-y": cy - (rowIndex / 100) * cy,
                "--fall-duration": `${fallDuration}ms`,
              } as React.CSSProperties
            }
            className={styles.coin}
            key={`${cx}-${cy}`}
            r={holeRadius}
            cx={cx}
            cy={cy}
            filter="url(#blurMe)"
            fill={fill}
          />
        );
      })}
    </>
  );
};
