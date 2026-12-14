import { ReactNode } from "react";

interface GalleryProps {
  children: ReactNode;
  modal: ReactNode;
}

export default function GalleryLayout({ children, modal }: GalleryProps) {
  return (
    <div>
      <div>{children}</div>
      <div>{modal}</div>
    </div>
  );
}
