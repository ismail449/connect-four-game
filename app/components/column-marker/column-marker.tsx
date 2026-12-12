import { useEffect, useState } from "react";

import TickSound from "~/assets/audio/tick sound.mp3";
import Marker from "~/assets/images/column-marker.svg?react";
import { gameBoardId } from "~/constants/game-board";
import { useTurnContext } from "~/context/turn-context";
import { getMouseCX } from "~/utils/getMouseCX";
import { playSound } from "~/utils/playSound";

import styles from "./column-marker.module.css";

type Props = {
  additionalPadding: number;
};

const markerWidth = 38;
const markerHeight = 36;

export const ColumnMarker = ({ additionalPadding = 0 }: Props) => {
  const markerInitialPosition = 56 - markerWidth / 2 + additionalPadding;
  const [markerPosition, setMarkerPosition] = useState(markerInitialPosition);
  const {
    currentPlayer: { color },
  } = useTurnContext();

  useEffect(() => {
    const gameBoard = document.getElementById(gameBoardId);
    if (!gameBoard) return;

    const trackMouseMovement = (e: MouseEvent) => {
      const cx = getMouseCX(e, gameBoard);
      if (!cx) return;
      const nextMarkerPosition = cx + additionalPadding - markerWidth / 2;
      if (nextMarkerPosition === markerPosition) return;
      setMarkerPosition(nextMarkerPosition);
      playSound(TickSound);
    };
    gameBoard.addEventListener("mousemove", trackMouseMovement);

    return () => {
      gameBoard.removeEventListener("mousemove", trackMouseMovement);
    };
  }, [additionalPadding, markerPosition]);
  return (
    <Marker
      width={markerWidth}
      height={markerHeight}
      className={styles.marker}
      style={
        {
          "--player-color": color,
          position: "absolute",
          top: "-36px",
          left: `${markerPosition}px`,
        } as React.CSSProperties
      }
    />
  );
};
