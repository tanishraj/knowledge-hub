/**
 * Error.tsx
 * This file is used to display an error message when an
 * error occurs in the application. Since it is based on react error
 * boundaries, it must be a client component.
 *
 * Must be a client component
 *
 */

"use client";

import { Button } from "@tanishraj/ui-kit";

interface ErrorProps {
  error: Error;
  reset: () => void;
  refresh: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <Button appearance="outline" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
