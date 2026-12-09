const EXPERTISE = [
  "SolidWorks (CAD, FEA/stress simulation)",
  "Autodesk Inventor (CAD, FEA/stress simulation, mass properties analysis)",
  "Mechanical design & product development",
  "Structural/FEA analysis (von Mises stress, safety factor)",
  "Interest areas: mechanical design, product development, energy systems",
];

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24"
    >
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Expertise
      </h2>
      <ul className="mt-8 flex flex-col gap-3">
        {EXPERTISE.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-zinc-300"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
