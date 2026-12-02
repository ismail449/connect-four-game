import { useEffect, useState } from "react";

import TickSound from "~/assets/audio/tick sound.mp3";
import Marker from "~/assets/images/column-marker.svg?react";
import { useTurnContext } from "~/context/turn";
import { getMouseCX } from "~/utils/getMouseCX";
import { playSound } from "~/utils/playSound";

import styles from "./column-marker.module.css";

type Props = {
  boardContainerRef: React.RefObject<HTMLElement | null>;
  additionalPadding: number;
};

const markerWidth = 38;
const markerHeight = 36;

export const ColumnMarker = ({ boardContainerRef, additionalPadding = 0 }: Props) => {
  const markerInitialPosition = 56 - markerWidth / 2 + additionalPadding;
  const [markerPosition, setMarkerPosition] = useState(markerInitialPosition);
  const { getCurrentPlayer } = useTurnContext();
  const { color } = getCurrentPlayer();

  useEffect(() => {
    if (!boardContainerRef.current) return;
    const boardContainer = boardContainerRef.current;

    const trackMouseMovement = (e: MouseEvent) => {
      const cx = getMouseCX(e, boardContainer);
      if (!cx) return;
      const nextMarkerPosition = cx + additionalPadding - markerWidth / 2;
      if (nextMarkerPosition === markerPosition) return;
      setMarkerPosition(nextMarkerPosition);
      playSound(TickSound);
    };
    boardContainer.addEventListener("mousemove", trackMouseMovement);

    return () => {
      boardContainer.removeEventListener("mousemove", trackMouseMovement);
    };
  }, [boardContainerRef, additionalPadding, markerPosition]);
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
