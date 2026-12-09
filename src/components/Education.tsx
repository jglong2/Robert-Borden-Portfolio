import Image from "next/image";
import BorderGlow from "./BorderGlow";

export default function Education() {
  return (
    <section
      id="education"
      className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24"
    >
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Education
      </h2>
      <div className="mt-8">
        <BorderGlow
          colors={["#84CC16", "#3B82F6", "#A855F7"]}
          backgroundColor="#0a0a0a"
          borderRadius={15}
        >
          <div className="flex items-center justify-between gap-5 p-[1.875rem]">
            <div>
              <h3 className="text-[1.5625rem] font-semibold text-white">
                Texas Tech University
              </h3>
              <p className="mt-[5px] text-xl text-zinc-300">
                Mechanical Engineering
              </p>
              <p className="mt-[5px] text-[1.09375rem] text-zinc-400">
                GPA: 4.0/4.0
              </p>
            </div>
            <Image
              src="/Images/Texas_Tech_Athletics_logo.svg"
              alt="Texas Tech University logo"
              width={80}
              height={80}
              className="h-[60px] w-[60px] shrink-0 sm:h-20 sm:w-20"
            />
          </div>
        </BorderGlow>
      </div>
    </section>
  );
}
