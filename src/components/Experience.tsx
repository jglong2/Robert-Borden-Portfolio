import BorderGlow from "./BorderGlow";

const EXPERIENCE = [
  {
    org: "Red Raider Racing",
    context: "Texas Tech University's Formula SAE (FSAE) team",
    description:
      "Designed hardware for the EV27 car's auto-leveling cornering-calibration platform.",
  },
  {
    org: "Crimson Racing",
    context: "The University of Alabama's Formula SAE (FSAE) team",
    description:
      "Designed the Upper A-Arm assembly bracket — his first project completed independently outside of a class, with no instructions given.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24"
    >
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Experience
      </h2>
      <p className="mt-4 text-sm text-zinc-400">
        Team and project experience through Formula SAE involvement.
      </p>
      <ul className="mt-8 flex flex-col gap-6">
        {EXPERIENCE.map((item) => (
          <li key={item.org}>
            <BorderGlow
              colors={["#84CC16", "#3B82F6", "#A855F7"]}
              backgroundColor="#0a0a0a"
              borderRadius={12}
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">
                  {item.org}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{item.context}</p>
                <p className="mt-3 text-zinc-300">{item.description}</p>
              </div>
            </BorderGlow>
          </li>
        ))}
      </ul>
    </section>
  );
}
