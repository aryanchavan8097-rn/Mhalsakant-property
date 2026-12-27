import { useEffect } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export default function Lightbox({ images, activeIndex, onClose, onChange }) {
  const image = images[activeIndex];

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((activeIndex + 1) % images.length);
      if (event.key === "ArrowLeft") onChange((activeIndex - 1 + images.length) % images.length);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, images.length, onChange, onClose]);

  if (!image) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project photo gallery" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close gallery"><X size={23} /></button>
      {images.length > 1 && (
        <button className="lightbox-control lightbox-prev" onClick={(event) => { event.stopPropagation(); onChange((activeIndex - 1 + images.length) % images.length); }} aria-label="Previous image">
          <ArrowLeft size={20} />
        </button>
      )}
      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        <img src={image.url} alt={image.name} />
        <figcaption><span>{image.name}</span><span>{String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span></figcaption>
      </figure>
      {images.length > 1 && (
        <button className="lightbox-control lightbox-next" onClick={(event) => { event.stopPropagation(); onChange((activeIndex + 1) % images.length); }} aria-label="Next image">
          <ArrowRight size={20} />
        </button>
      )}
    </div>
  );
}
