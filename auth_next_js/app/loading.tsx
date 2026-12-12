export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div
        role="status"
        aria-label="Loading"
        className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"
      />
    </div>
  );
}
