import { ReactNode } from "react";

export default function LayoutGrouping({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <header className="bg-orange-500 p-4">
        Login Specific Layout Header
      </header>
      <div>{children}</div>
      <footer className="bg-orange-500 p-4">
        Login Specific Layout Footer
      </footer>
    </div>
  );
}
