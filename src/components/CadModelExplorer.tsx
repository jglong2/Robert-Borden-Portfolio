"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { CAD_MODELS } from "@/lib/models-data";

const ModelViewer = dynamic(() => import("./ModelViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex aspect-square w-full items-center justify-center rounded-lg border border-white/10 bg-black/40 text-sm text-zinc-500">
      Loading viewer…
    </div>
  ),
});

export default function CadModelExplorer() {
  const [selectedSlug, setSelectedSlug] = useState(CAD_MODELS[0]?.slug);
  const selected =
    CAD_MODELS.find((model) => model.slug === selectedSlug) ?? CAD_MODELS[0];

  if (!selected) {
    return (
      <p className="text-zinc-400">No CAD models have been added yet.</p>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-[240px_1fr]">
      <div>
        <label htmlFor="cad-model-select" className="sr-only">
          Choose a project
        </label>
        <select
          id="cad-model-select"
          className="mb-4 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white md:hidden"
          value={selected.slug}
          onChange={(event) => setSelectedSlug(event.target.value)}
        >
          {CAD_MODELS.map((model) => (
            <option key={model.slug} value={model.slug}>
              {model.title}
            </option>
          ))}
        </select>
        <ul className="hidden flex-col gap-2 md:flex">
          {CAD_MODELS.map((model) => (
            <li key={model.slug}>
              <button
                type="button"
                onClick={() => setSelectedSlug(model.slug)}
                aria-current={model.slug === selected.slug}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  model.slug === selected.slug
                    ? "border-lime-400/60 bg-lime-400/10 text-white"
                    : "border-white/10 text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {model.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <ModelViewer
          src={selected.modelSrc}
          alt={selected.title}
          poster={selected.poster}
        />
        <div className="mt-4">
          <h3 className="text-xl font-semibold text-white">
            {selected.title}
          </h3>
          <p className="mt-1 text-sm text-zinc-400">{selected.org}</p>
          <p className="mt-3 text-zinc-300">{selected.description}</p>
          <p className="mt-3 text-xs font-medium tracking-wide text-zinc-500 uppercase">
            {selected.tool}
          </p>
        </div>
      </div>
    </div>
  );
}
