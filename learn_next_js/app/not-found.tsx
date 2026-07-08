import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundBlock() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
        Sorry, the page you&apos;re looking for doesn&apos;t exist or may have
        been moved.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button>
          <Link href="/">Back to home</Link>
        </Button>
        <Button variant="outline">
          <Link href="/contact">Contact support</Link>
        </Button>
      </div>
    </section>
  );
}
