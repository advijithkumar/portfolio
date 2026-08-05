import Image from "next/image";

interface ArchitectureDiagramProps {
  src: string;
  alt: string;
  caption?: string;
}

export function ArchitectureDiagram({
  src,
  alt,
  caption,
}: ArchitectureDiagramProps) {
  return (
    <figure className="my-12">
      <div className="overflow-hidden rounded-2xl border bg-background p-4 sm:p-6">
        <Image
          src={src}
          alt={alt}
          width={2000}
          height={1200}
          className="h-auto w-full"
        />
      </div>

      {caption && (
        <figcaption className="mt-4 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}