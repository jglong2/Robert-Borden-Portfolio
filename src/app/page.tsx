import Image from "next/image";
import { Download, Mail } from "lucide-react";
import Aurora from "@/components/Aurora";
import BorderGlow from "@/components/BorderGlow";
import Nav from "@/components/Nav";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Photos from "@/components/Photos";
import Expertise from "@/components/Expertise";

export default function Home() {
  return (
    <>
      <Nav />
      <div
        id="home"
        className="relative flex min-h-screen w-full scroll-mt-20 items-center justify-center overflow-hidden bg-black"
      >
        <div className="absolute inset-0 z-0" data-testid="aurora-background">
          <Aurora
            colorStops={["#84CC16", "#3B82F6", "#A855F7"]}
            amplitude={0.5}
            blend={0.3}
          />
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-12 px-6 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
              Robert Borden
            </h1>
            <p className="text-lg text-zinc-200 sm:text-2xl">
              Mechanical Engineering Student · Texas Tech University
            </p>
            <div className="flex items-center gap-4">
              <a
                href="mailto:Robertborden333@gmail.com"
                aria-label="Email Robert Borden"
                className="text-zinc-300 transition-colors hover:text-white"
              >
                <Mail className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/robert-borden3/"
                target="_blank"
                rel="noreferrer"
                aria-label="Robert Borden on LinkedIn"
                className="text-zinc-300 transition-colors hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.446-2.136 2.940v5.666H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.370 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <BorderGlow
                colors={["#84CC16", "#3B82F6", "#A855F7"]}
                backgroundColor="#0a0a0a"
                borderRadius={999}
              >
                <a
                  href="/Robert%20Borden%20Resume(TxTech)%205-17.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:text-white"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </BorderGlow>
            </div>
          </div>
          <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-full ring-4 ring-white/20 md:h-64 md:w-64 lg:h-80 lg:w-80">
            <Image
              src="/Images/RobertHeadshot.jpeg"
              alt="Robert Borden"
              fill
              sizes="(max-width: 768px) 192px, (max-width: 1024px) 256px, 320px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
      <main className="bg-black">
        <About />
        <Education />
        <Experience />
        <Projects />
        <Photos />
        <Expertise />
      </main>
    </>
  );
}
