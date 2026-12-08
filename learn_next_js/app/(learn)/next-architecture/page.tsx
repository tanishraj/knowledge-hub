import { loadMarkdown } from "@/lib/markdown";

const md = loadMarkdown("app/(learn)/next-architecture/content.md");

export default function NextArchitecturePage() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      {md.introduction}
      {md.theorysssss}
    </div>
  );
}
