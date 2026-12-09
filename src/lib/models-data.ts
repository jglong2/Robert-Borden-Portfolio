export type CadModel = {
  slug: string;
  title: string;
  org: string;
  tool: string;
  description: string;
  modelSrc: string;
  poster?: string;
};

export const CAD_MODELS: CadModel[] = [
  {
    slug: "auto-leveling-platform",
    title: "Auto-Leveling Cornering Calibration Platform",
    org: "Red Raider Racing — Texas Tech University FSAE (EV27)",
    tool: "SolidWorks",
    description:
      "Hardware for an auto-leveling platform enabling portable cornering calibration for the EV27 car, with independently adjustable length and width and a 500 lb load capacity.",
    modelSrc: "/models/auto-leveling-platform.glb",
    poster: "/projects/auto-leveling-platform-1.png",
  },
  {
    slug: "jar-opener",
    title: "Redesigned Jar Opener",
    org: "Class project",
    tool: "SolidWorks (FEA)",
    description:
      "A redesigned jar opener in Aluminum 6061, validated with 3 FEA simulations against conservative jar-opening moment estimates.",
    modelSrc: "/models/jar-opener.glb",
    poster: "/projects/jar-opener-4-final.png",
  },
];
