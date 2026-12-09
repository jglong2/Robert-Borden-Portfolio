"use client";

import "@google/model-viewer";
import { useEffect, useRef, useState } from "react";

type ModelViewerProps = {
  src: string;
  alt: string;
  poster?: string;
};

export default function ModelViewer({ src, alt, poster }: ModelViewerProps) {
  const ref = useRef<HTMLElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setHasError(false);
    const handleError = () => setHasError(true);
    el.addEventListener("error", handleError);
    return () => el.removeEventListener("error", handleError);
  }, [src]);

  if (hasError) {
    return (
      <div className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-lg border border-white/10 bg-black/40 p-6 text-center text-sm text-zinc-400">
        <p>No 3D model found at {src}.</p>
        <p>
          Export the project from SolidWorks as glTF/GLB and add it to{" "}
          <code className="text-zinc-300">public/models/</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="aspect-square w-full overflow-hidden rounded-lg border border-white/10 bg-black/40">
      <model-viewer
        ref={ref}
        src={src}
        alt={alt}
        poster={poster}
        camera-controls
        auto-rotate
        shadow-intensity="1"
        exposure="1"
        loading="eager"
        reveal="auto"
        className="h-full w-full"
      />
    </div>
  );
}
