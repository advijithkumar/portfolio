import Image from "next/image";

interface ProjectImageProps {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export function ProjectImage({
  src,
  alt,
  caption,
  width = 1600,
  height = 900,
}: ProjectImageProps) {
  return (
    <figure className="my-10">
      <div className="overflow-hidden rounded-2xl border bg-muted">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.01]"
        />
      </div>

      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}