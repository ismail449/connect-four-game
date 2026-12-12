import HitSound from "~/assets/audio/hit sound.mp3";
import { holeRadius, rows } from "~/constants/game-board";
import { useTurnContext } from "~/context/turn-context";
import { playSound } from "~/utils/playSound";

import styles from "./game-board-coins.module.css";

export const GameBoarCoins = () => {
  const { coins } = useTurnContext();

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
