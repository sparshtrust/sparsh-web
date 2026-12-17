import Image from "@/components/ui/ImageSpinner";
import Crop from "@/components/ui/Crop";

const SIZES = "(max-width: 680px) 90vw, 830px";

function Photo({ photo, alt }) {
  // crop = Figma placement inside the 828x620 frame; without one the photo simply covers the frame
  return photo.crop ? (
    <Crop src={photo.src} alt={alt} frame={[828, 620]} box={photo.crop} sizes={SIZES} loading="eager" />
  ) : (
    <Image spinner={false} src={photo.src} alt={alt} fill sizes={SIZES} loading="eager" draggable={false} className="object-cover" />
  );
}

/**
 * Sliding photo frame. Each navigation lays a new photo on top, which slides in from the side you are heading to
 * (`dir` 1 = next, -1 = previous), so fast clicking stacks smoothly instead of jumping.
 */
export default function TestimonialPhotos({ photos, layers, onSettled, className = "" }) {
  const current = photos[layers.at(-1).index];
  return (
    <figure aria-label={current.label} aria-live="polite" className={`relative isolate aspect-[828/620] overflow-hidden rounded-24 bg-[#6f4747] max-tab:self-start ${className}`}>
      {/* Loads every photo up front, so none is still blank when it slides in */}
      <div aria-hidden="true" className="absolute inset-0 opacity-0">
        {photos.map((p) => (
          <Photo key={p.src} photo={p} alt="" />
        ))}
      </div>

      {layers.map((layer, i) => {
        const top = i === layers.length - 1;
        return (
          <div
            key={layer.id}
            style={{ "--dir": layer.dir }}
            onAnimationEnd={(e) => top && e.target === e.currentTarget && onSettled()}
            className={`absolute inset-0 overflow-hidden ${layer.dir ? "photo-slide" : ""}`}
          >
            <div className={`absolute inset-0 ${layer.dir ? "photo-parallax" : ""}`}>
              <Photo photo={photos[layer.index]} alt={top ? photos[layer.index].alt || photos[layer.index].label : ""} />
            </div>
          </div>
        );
      })}
    </figure>
  );
}
