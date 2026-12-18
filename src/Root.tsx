import { Composition } from "remotion";
import { FolderReveal } from "./Composition";
export const RemotionRoot = () => (
  <Composition
    id="FolderReveal"
    component={FolderReveal}
    width={1920}
    height={1080}
    fps={60}
    durationInFrames={589}
  />
);
