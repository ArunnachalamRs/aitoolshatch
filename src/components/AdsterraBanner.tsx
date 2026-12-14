
"use client";

import { useEffect } from "react";

export default function AdsterraBanner() {
  useEffect(() => {
    const containerId =
      "container-2106d3539eea7a251247494b4fbc38e6";

    const container = document.getElementById(containerId);

    if (!container || container.dataset.loaded === "true") {
      return;
    }

    container.dataset.loaded = "true";

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.src =
      "https://bauval.org/21/2106d3539eea7a251247494b4fbc38e6";

    container.appendChild(script);
  }, []);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="mb-3 text-center">
        <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
          Advertisement
        </span>
      </div>

      <div className="w-full flex justify-center overflow-hidden">
        <div
          id="container-2106d3539eea7a251247494b4fbc38e6"
          className="w-full"
        />
      </div>
    </section>
  );
}
