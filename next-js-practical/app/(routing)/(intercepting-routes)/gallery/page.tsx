import Link from "next/link";

export default function GalleryPage() {
  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <Link href="/gallery/photo/1">Open photo</Link>
    </div>
  );
}
