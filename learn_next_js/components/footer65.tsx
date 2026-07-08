"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "cn";

type Props = Partial<Footer65Props>;

const person8 = {
  name: "Tanish Singh",
  firstName: "Tanish",
  lastName: "Singh",
  initials: "TS",
  email: "hire.tanishraj@gmail.com",
  username: "tanishraj",
  role: "Software Engineer",
  company: "MedTech",
  location: "bangalore, India",
  avatar:
    "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/avatar8.webp",
};

interface FooterLink {
  label: string;
  href: string;
}

interface Footer65Props {
  name: string;
  links: FooterLink[];
  copyright: string;
  className?: string;
}

const defaultProps: Footer65Props = {
  name: person8.name,
  links: [
    { label: "Uses", href: "#" },
    { label: "Contact", href: "#" },
  ],
  copyright: `© ${new Date().getFullYear()} ${person8.name}`,
};

const strokes = [
  "M34 6 C 34 18, 34 32, 30 42 C 27 49, 18 50, 15 44 C 13 40, 17 37, 22 38",
  "M40 30 C 41 34, 42 38, 45 36 C 48 33, 50 24, 52 16 C 53 26, 52 34, 54 36 C 56 38, 58 30, 60 30 C 63 30, 61 37, 64 37 C 67 37, 66 30, 69 30 C 72 30, 71 37, 74 37 C 77 37, 77 31, 80 30 C 83 30, 83 36, 86 36",
  "M24 46 C 50 44, 80 42, 106 39",
  "M40.5 24.5 l 0.6 -0.4",
];

// A CSS animation (not JS) draws the strokes, so it finishes cleanly and
// reduced-motion visitors get the complete signature from the start.
const signatureCss = `
@keyframes footer65-draw { to { stroke-dashoffset: 0; } }
.footer65-signature path { stroke-dasharray: 1; stroke-dashoffset: 1; }
.footer65-signature[data-drawn="true"] path {
  animation: footer65-draw 1.4s cubic-bezier(0.65, 0, 0.35, 1) forwards;
}
@media (prefers-reduced-motion: reduce) {
  .footer65-signature path { stroke-dashoffset: 0; animation: none !important; }
}
`;

const Signature = ({ name }: { name: string }) => {
  const ref = useRef<React.ComponentRef<"svg">>(null);
  const inView = useInView(ref, { once: true });
  return (
    <>
      <style>{signatureCss}</style>
      <svg
        ref={ref}
        viewBox="0 0 120 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label={`${name}'s signature`}
        data-drawn={inView}
        className="footer65-signature -mb-2 h-12 w-auto text-foreground/80"
      >
        {strokes.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            style={{ animationDelay: `${0.3 + i * 0.45}s` }}
          />
        ))}
      </svg>
    </>
  );
};

const Footer65 = (props: Props) => {
  const { name, links, copyright, className } = { ...defaultProps, ...props };

  return (
    <footer
      className={cn(
        "bg-background border-t pb-5 lg:pb-10 pt-2 lg:pt-5",
        className,
      )}
    >
      <div className="mx-auto flex w-full items-end justify-between gap-6 px-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted-foreground">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/40"
            >
              {link.label}
            </a>
          ))}
          <span className="text-muted-foreground/70">{copyright}</span>
        </div>
        <Signature name={name} />
      </div>
    </footer>
  );
};

export { Footer65 };
