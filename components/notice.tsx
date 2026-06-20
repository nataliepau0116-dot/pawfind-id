export function Notice({ message }: { message?: string | string[] }) {
  const text = Array.isArray(message) ? message[0] : message;

  if (!text) {
    return null;
  }

  return (
    <div className="rounded-lg border border-teal/20 bg-teal/10 px-4 py-3 text-sm font-medium text-ink">
      {text}
    </div>
  );
}
