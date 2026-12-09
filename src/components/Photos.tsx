import BounceCards from "./BounceCards";

export default function Photos() {
  return (
    <section
      id="photos"
      className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24"
    >
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Photos
      </h2>
      <p className="mt-4 text-zinc-300">
        A closer look at some of the CAD and FEA work above.
      </p>
      <div className="flex justify-center py-8">
        <BounceCards
          images={[
            "/projects/auto-leveling-platform-1.png",
            "/projects/upper-a-arm-bracket-1.png",
            "/projects/jar-opener-4-final.png",
            "/projects/cantilever-beam-1.png",
          ]}
          containerWidth={500}
          containerHeight={300}
          animationDelay={0.3}
          animationStagger={0.08}
          easeType="elastic.out(1, 0.5)"
          transformStyles={[
            "rotate(8deg) translate(-140px)",
            "rotate(-4deg) translate(-46px)",
            "rotate(4deg) translate(46px)",
            "rotate(-8deg) translate(140px)",
          ]}
          enableHover={true}
        />
      </div>
    </section>
  );
}
