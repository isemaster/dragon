import hero from "./img/hero.webp";
import head from "./img/head.webp";
import wing from "./img/wing.webp";
import scales from "./img/scales.webp";
import claws from "./img/claws.webp";
import foundry from "./img/foundry.webp";
import maquette from "./img/maquette.webp";
import studio from "./img/studio.webp";
import monument from "./img/monument.webp";

export const IMG = {
  hero,
  head,
  wing,
  scales,
  claws,
  foundry,
  maquette,
  studio,
  monument,
} as const;

/** Natural pixel size of the hero frame — used to pin effects & hotspots to the image. */
export const HERO_SIZE = { w: 1280, h: 720 } as const;
