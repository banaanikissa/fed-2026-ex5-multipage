"use client";

export function ErrorAlert({
  error,
  resetErrorBoundary,
}: {
  error: unknown;
  resetErrorBoundary?: () => void;
}) {
  const message = error instanceof Error ? error.message : "Unknown error";
  return (
    <div role="alert">
      <h3>Something went wrong</h3>
      <p>{message}</p>
      {resetErrorBoundary && (
        <button type="button" onClick={resetErrorBoundary}>
          Retry
        </button>
      )}
    </div>
  );
}
