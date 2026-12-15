/**
 * CLIENT COMPONENT PAGE
 */

"use client";

export default function ENVVariable() {
  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Environment Variable</h1>

      <div className="flex flex-col flex-1">
        <h2 className="text-lg font-bold">Accessing inside Server Component</h2>
        <div>
          DATABASE URL from ENV:
          {process.env.DATABASE_URL ??
            "Not accessible since this is not prefixed with NEXT_PUBLIC"}
        </div>
        <div>ANALYTICS ID from ENV:{process.env.NEXT_PUBLIC_ANALYTICS_ID}</div>
      </div>
    </div>
  );
}
