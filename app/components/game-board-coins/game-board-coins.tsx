import { Fragment } from "react/jsx-runtime";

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
      <defs>
        <circle id="outerCircle" cx="50" cy="50" r="30" fill="white" />
        <circle id="innerCircle" cx="50" cy="50" r="20" />

        <filter id="cutout" filterUnits="userSpaceOnUse" x="0" y="0">
          <feImage href="#outerCircle" result="outerCircle" />
          <feImage href="#innerCircle" result="innerCircle" />

          <feComposite in="outerCircle" in2="innerCircle" operator="out" result="ring" />
          <feComposite in="ring" in2="SourceGraphic" operator="over" />
        </filter>
      </defs>
      {coins.map(({ cx, cy, fill, rowIndex, won }, index) => {
        const isLastIndex = index === coins.length - 1;
        const suppressAnimationAndSound = won && !isLastIndex;
        const fallDuration = suppressAnimationAndSound ? 0 : (rowIndex + 1) * 100;
        const fallVolume = rowIndex / (rows - 1);
        return (
          <Fragment key={`${cx}-${cy}`}>
            <circle
              onAnimationStart={() =>
                suppressAnimationAndSound
                  ? undefined
                  : onFallAnimationStart(fallDuration, fallVolume)
              }
              style={
                {
                  "--landing-y": cy,
                  "--re-bounce-y": cy - (rowIndex / 100) * cy,
                  "--fall-duration": `${fallDuration}ms`,
                } as React.CSSProperties
              }
              className={styles.coin}
              r={holeRadius}
              cx={cx}
              cy={cy}
              filter={"url(#blurMe)"}
              fill={fill}
            />
            {won && (
              <circle
                style={
                  {
                    "--landing-y": cy,
                    "--re-bounce-y": cy - (rowIndex / 100) * cy,
                    "--fall-duration": `${fallDuration}ms`,
                  } as React.CSSProperties
                }
                className={styles.coin}
                cx={cx}
                cy={cy}
                r={15}
                fill="none"
                stroke="white"
                strokeWidth={5}
              />
            )}
          </Fragment>
        );
      })}
    </>
  );
};
