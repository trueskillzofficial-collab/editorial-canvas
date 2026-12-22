
export interface GalleryPhoto {
  src: string;
  /** Dimensioni reali: riservano lo spazio ed evitano salti mentre la foto si carica */
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  /** Tailwind columns classes for the masonry layout */
  columns?: string;
}

const PhotoGallery = ({
  photos,
  columns = "columns-1 sm:columns-2 lg:columns-3",
}: PhotoGalleryProps) => (
  <div className={`${columns} gap-6`}>
    {photos.map((photo, i) => (
      <figure
        key={photo.src}
        className="reveal mb-6 break-inside-avoid"
      >
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          className="w-full h-auto rounded-sm shadow-lg"
          loading="lazy"
        />
        {photo.caption && (
          <figcaption className="text-xs text-muted-foreground italic mt-3">
            {photo.caption}
          </figcaption>
        )}
      </figure>
    ))}
  </div>
);

export default PhotoGallery;
