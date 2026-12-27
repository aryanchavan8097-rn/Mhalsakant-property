import { Image as ImageIcon } from "lucide-react";
import { findProjectImage } from "../assets/images.js";

export default function ProjectImage({
  category,
  keywords = [],
  strictKeywords = false,
  alt = "",
  className = "",
  imageClassName = "",
  loading = "lazy",
}) {
  const image = findProjectImage(category, keywords, strictKeywords);

  return (
    <div className={`project-image ${className}`}>
      {image ? (
        <>
          <img
            className={imageClassName}
            src={image.url}
            alt={alt}
            loading={loading}
            fetchpriority={loading === "eager" ? "high" : undefined}
          />
          {image.reference && (
            <span
              className="image-reference-badge"
              title="Illustrative stock image; not Vindhya Heights project photography."
            >
              Stock · not project
            </span>
          )}
        </>
      ) : (
        <div className="image-placeholder" aria-label="Project photo placeholder">
          <span className="placeholder-mark"><ImageIcon size={20} strokeWidth={1.2} /></span>
          <span className="placeholder-label">{category.replace("-", " ")} photograph</span>
          <span className="placeholder-note">Add your image to src/assets/images/{category}/</span>
        </div>
      )}
    </div>
  );
}
