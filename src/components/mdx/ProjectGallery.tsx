import { ProjectImage } from "./ProjectImage";

interface ProjectGalleryProps {
  images: {
    src: string;
    alt: string;
  }[];
}

export function ProjectGallery({
  images,
}: ProjectGalleryProps) {
  return (
    <div className="my-10 grid gap-5 sm:grid-cols-2">
      {images.map((image) => (
        <ProjectImage
          key={image.src}
          src={image.src}
          alt={image.alt}
        />
      ))}
    </div>
  );
}