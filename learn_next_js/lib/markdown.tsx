import fs from "node:fs";
import path from "node:path";
import type { ReactElement } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Name of the section that holds any text written above the first `##` heading. */
const PREAMBLE = "preamble";

function slugify(heading: string) {
  return heading
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

/**
 * Splits markdown into sections at each `## Heading`.
 * The section id is the slugified heading: `## Core Concepts` -> "core-concepts".
 * The heading line stays in the section's content. `##` lines inside fenced
 * code blocks are ignored.
 */
function splitSections(source: string) {
  const sections = new Map<string, string[]>();
  let current = PREAMBLE;
  let inFence = false;

  for (const line of source.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;

    const heading = !inFence && line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (heading) current = slugify(heading[1]);

    if (!sections.has(current)) sections.set(current, []);
    sections.get(current)!.push(line);
  }

  return new Map(
    [...sections]
      .map(([id, lines]) => [id, lines.join("\n").trim()] as const)
      .filter(([, content]) => content.length > 0),
  );
}

/** "Core Concepts", "core-concepts", "coreConcepts" and "CoreConcepts" all become "coreconcepts". */
function normalizeKey(key: string) {
  return key.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Property names React, Next.js or `await` may probe on any object; never treat them as typos.
const IGNORED_KEYS = new Set(["then", "toJSON", "$$typeof", "constructor"]);

/**
 * Loads a markdown file (path relative to the project root) and returns an
 * object with one rendered element per `##` section:
 *
 *   const md = loadMarkdown("app/(learn)/topic/content.md");
 *   <>{md.introduction}<MyComponent />{md.coreConcepts}</>
 *
 * Lookup ignores case, spaces and hyphens. An unknown section never throws:
 * it logs a warning and shows a "Could not load" note in development, and
 * renders nothing in production.
 *
 * Call it at module scope. The .md file is not a module, so the dev server
 * doesn't watch it: in development it is re-read on every render (refresh the
 * browser to see edits); in production it is read once. Sync reads are fine
 * with cacheComponents: they run during prerender and land in the static shell.
 */
export function loadMarkdown(file: string) {
  const isDev = process.env.NODE_ENV !== "production";
  let cached: ReturnType<typeof parse> | undefined;

  function parse() {
    const source = fs.readFileSync(path.join(process.cwd(), file), "utf-8");
    const sections = splitSections(source);

    const elements = new Map<string, ReactElement>();
    for (const [id, content] of sections) {
      elements.set(
        normalizeKey(id),
        <div key={id} className="prose dark:prose-invert max-w-none">
          <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
        </div>,
      );
    }
    return { sections, elements };
  }

  const load = () => (isDev ? parse() : (cached ??= parse()));

  return new Proxy({} as Record<string, ReactElement | null>, {
    get(_, key) {
      if (typeof key !== "string" || IGNORED_KEYS.has(key)) return undefined;

      const { sections, elements } = load();
      const element = elements.get(normalizeKey(key));
      if (element) return element;

      const available = [...sections.keys()].join(", ");
      console.warn(
        `[markdown] No section "${key}" in ${file}. Available: ${available}`,
      );

      // Visible hint while developing; renders nothing for visitors in production.
      if (!isDev) return null;
      return (
        <p className="rounded-md border border-dashed p-3 text-sm text-muted-foreground">
          Could not load section <code>{key}</code>. Available: {available}
        </p>
      );
    },
  });
}
