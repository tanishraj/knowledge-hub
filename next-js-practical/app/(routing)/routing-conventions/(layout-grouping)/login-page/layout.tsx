import type { ReactNode } from "react";

export default function LoginLayout({
  children,
  featured,
}: {
  children: ReactNode;
  featured: ReactNode;
}) {
  return (
    <>
      <div>{children}</div>
      <div>{featured}</div>
    </>
  );
}
