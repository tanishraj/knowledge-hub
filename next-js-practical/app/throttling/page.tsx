"use client";

import { useEffect, useState } from "react";

export default function Throttling() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer: number | undefined;

    function handleScroll() {
      if (timer !== undefined) return;

      timer = window.setTimeout(() => {
        const height =
          document.documentElement.scrollHeight - window.innerHeight;
        const percentage = height > 0 ? (window.scrollY / height) * 100 : 100;

        setProgress(Math.round(Math.min(100, Math.max(0, percentage))));
        timer = undefined;
      }, 1000);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="container mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Throttling Example</h1>
      <p>
        A reading-progress indicator that updates at most once per second.
      </p>

      <div className="sticky top-0 bg-white p-4 text-slate-900">
        <progress
          aria-label="Reading progress"
          value={progress}
          max={100}
          className="w-full"
        />
        <p>{progress}% read</p>
      </div>

      <article className="flex min-h-[200vh] flex-col justify-between py-6">
        <p>
          Scroll through this sample article to see the progress indicator
          update.
        </p>
        <p>
          Reading progress helps readers track their position in long articles.
        </p>
        <p>End of article.</p>
      </article>
    </div>
  );
}
