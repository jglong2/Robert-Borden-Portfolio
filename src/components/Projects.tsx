import Image from "next/image";
import BorderGlow from "./BorderGlow";

type ProjectImage = {
  src: string;
  alt: string;
};

type Project = {
  title: string;
  org: string;
  description: string;
  tool: string;
  images: ProjectImage[];
};

const PROJECTS: Project[] = [
  {
    title: "Auto-Leveling Cornering Calibration Platform",
    org: "Red Raider Racing — Texas Tech University FSAE (EV27)",
    description:
      "Designed the hardware for an auto-leveling platform, with the purpose of enabling portable cornering calibration for the EV27 car for Red Raider Racing. The goal of the design was to make it with independently adjustable length and width on the main platform with a load capacity of 500 lbs.",
    tool: "SolidWorks",
    images: [
      {
        src: "/projects/auto-leveling-platform-1.png",
        alt: "Isometric assembled view of the auto-leveling cornering calibration platform",
      },
      {
        src: "/projects/auto-leveling-platform-2.png",
        alt: "View with the top platform and some side panels turned off",
      },
      {
        src: "/projects/auto-leveling-platform-3.png",
        alt: "Side elevation cross-section of the auto-leveling cornering calibration platform",
      },
    ],
  },
  {
    title: "Upper A-Arm Assembly Bracket",
    org: "Crimson Racing — The University of Alabama FSAE",
    description:
      "Designed the Upper A-Arm assembly bracket for Crimson Racing, the Formula SAE organization at The University of Alabama. This was the first project done outside of a class with no instructions. It was designed and tested in SolidWorks and ended up being the lightest iteration in the team's history.",
    tool: "SolidWorks (FEA)",
    images: [
      {
        src: "/projects/upper-a-arm-bracket-1.png",
        alt: "Isometric render of the Upper A-Arm assembly bracket",
      },
      {
        src: "/projects/upper-a-arm-bracket-2-fea.png",
        alt: "FEA von Mises stress plot of the Upper A-Arm assembly bracket",
      },
    ],
  },
  {
    title: "Redesigned Jar Opener",
    org: "Class project",
    description:
      "For a class project to design a product solving an everyday problem, designed a new iteration of a jar opener combining elements from various products on the market. Chose Aluminum 6061 for its balance of cost and strength, and ran 3 FEA simulations — one per jar-slot fixture constraint — using conservative estimates for the moment required to open a jar, to confirm no slot would fail while others passed. The remaining hardware (excluded from testing due to its resilient nature) was added for the final assembly.",
    tool: "SolidWorks (FEA)",
    images: [
      {
        src: "/projects/jar-opener-1-fea.png",
        alt: "FEA safety-factor simulation of the first jar-slot fixture constraint",
      },
      {
        src: "/projects/jar-opener-2-fea.png",
        alt: "FEA safety-factor simulation of the second jar-slot fixture constraint",
      },
      {
        src: "/projects/jar-opener-3-fea.png",
        alt: "FEA safety-factor simulation of the third jar-slot fixture constraint",
      },
      {
        src: "/projects/jar-opener-4-final.png",
        alt: "Final assembled render of the redesigned jar opener",
      },
    ],
  },
  {
    title: "Lightweight Cantilever Beam",
    org: "Class project / competition",
    description:
      "Designed a cantilever beam for a class competition requiring it to hold 10 lbs. of end load while being as light as possible, with the lightest passing design winning. The final design weighed 0.032 lb and placed 2nd lightest in the class. The project concluded with an 11-page report on the design process and design philosophy.",
    tool: "Autodesk Inventor (FEA)",
    images: [
      {
        src: "/projects/cantilever-beam-1.png",
        alt: "Isometric render of the lightweight cantilever beam",
      },
      {
        src: "/projects/cantilever-beam-2-fea.png",
        alt: "FEA safety-factor stress plot of the cantilever beam under load",
      },
      {
        src: "/projects/cantilever-beam-3-properties.png",
        alt: "Mass and physical properties readout showing 0.032 lb mass alongside a top-down view",
      },
    ],
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article>
      <BorderGlow
        colors={["#84CC16", "#3B82F6", "#A855F7"]}
        backgroundColor="#0a0a0a"
        borderRadius={12}
      >
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-zinc-400">{project.org}</p>
          <p className="mt-3 text-zinc-300">{project.description}</p>
          <p className="mt-3 text-xs font-medium tracking-wide text-zinc-500 uppercase">
            {project.tool}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {project.images.map((image) => (
              <div
                key={image.src}
                className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-black"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </BorderGlow>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24"
    >
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Projects
      </h2>
      <div className="mt-8 flex flex-col gap-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
