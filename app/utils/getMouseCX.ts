import { columns, holeRadius, padding } from "~/constants/game-board";

import { calculateDistance } from "./calculateGridHolePosition";

export const getMouseCX = (e: MouseEvent, boardContainer: HTMLElement) => {
  const board = boardContainer.getBoundingClientRect();
  const boardWidth = board.right - board.left;
  const columnWidth = boardWidth / columns;
  const exactXPosition = e.clientX - board.left;

  let columnIndex = Math.floor(exactXPosition / columnWidth);

  if (columnIndex < 0) columnIndex = 0;
  if (columnIndex >= columns) columnIndex = columns - 1;

  const cx = calculateDistance(columnIndex, holeRadius, padding);
  if (exactXPosition > cx + holeRadius || exactXPosition < cx - holeRadius) return;
  return cx;
};
