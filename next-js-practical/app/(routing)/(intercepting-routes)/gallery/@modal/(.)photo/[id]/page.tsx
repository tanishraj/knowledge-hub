"use client";

import { useParams, useRouter } from "next/navigation";

export default function PhotoModal() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="photo-title"
        className="w-full max-w-md rounded-lg bg-white p-6 text-slate-900"
      >
        <h2 id="photo-title" className="text-xl font-bold">
          Photo {id}
        </h2>

        <p className="my-4">This is the photo preview.</p>

        <button
          type="button"
          className="btn-primary"
          onClick={() => router.back()}
        >
          Close
        </button>
      </section>
    </div>
  );
}
