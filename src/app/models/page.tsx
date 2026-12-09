import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import CadModelExplorer from "@/components/CadModelExplorer";

export const metadata: Metadata = {
  title: "3D CAD Models — Robert Borden",
  description:
    "Interactive 3D viewer for Robert Borden's SolidWorks engineering projects.",
};

export default function ModelsPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-7xl px-6 py-16">
        <Link
          href="/#projects"
          className="text-sm text-zinc-400 transition-colors hover:text-white"
        >
          ← Back to projects
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          3D CAD Models
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-300">
          Explore interactive 3D models of Robert&apos;s engineering
          projects, exported directly from SolidWorks. Drag to rotate, scroll
          to zoom.
        </p>
        <div className="mt-10">
          <CadModelExplorer />
        </div>
      </main>
    </>
  );
}
