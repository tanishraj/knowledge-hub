"use cache";

import { cacheTag } from "next/cache";
import InValidateButton from "./_component";

export default async function UseCacheExample() {
  cacheTag("timer");
  const cachedAt = new Date().toLocaleString();
  return (
    <div className="container mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">`use cache` directive</h1>
      <p>Time when it was cached: {cachedAt}</p>

      <InValidateButton />
    </div>
  );
}
