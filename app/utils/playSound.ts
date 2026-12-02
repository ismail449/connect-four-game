export const playSound = (soundFilePath: string, volume?: number) => {
  const hitSound = new Audio(soundFilePath);
  if (volume !== undefined) hitSound.volume = volume;
  hitSound.play();
};
