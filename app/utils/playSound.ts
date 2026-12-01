export const playSound = (soundFilePath: string, volume?: number) => {
  console.log({ soundFilePath });
  const hitSound = new Audio(soundFilePath);
  if (volume !== undefined) hitSound.volume = volume;
  hitSound.play();
};
