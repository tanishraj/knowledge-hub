export default function Spinner() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
