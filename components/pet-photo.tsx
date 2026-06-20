type PetPhotoProps = {
  src?: string | null;
  name: string;
  priority?: boolean;
};

export function PetPhoto({ src, name, priority = false }: PetPhotoProps) {
  if (src) {
    return (
      // Owner-provided photo URLs may come from any host, so use a plain image.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        loading={priority ? "eager" : "lazy"}
        className="aspect-square w-full rounded-lg object-cover"
      />
    );
  }

  return (
    <div className="grid aspect-square w-full place-items-center rounded-lg border border-ink/10 bg-mist text-center">
      <div>
        <div className="text-5xl font-black text-ink">{name.slice(0, 1).toUpperCase()}</div>
        <div className="mt-2 text-sm font-semibold text-ink/55">No photo yet</div>
      </div>
    </div>
  );
}
