const imageModules = import.meta.glob(
  "./images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { eager: true, query: "?url", import: "default" },
);

const imageEntries = Object.entries(imageModules)
  .map(([path, url]) => {
    const [, category, filename] = path.match(/^\.\/images\/([^/]+)\/(.+)$/) ?? [];
    if (!category || !filename) return null;

    return {
      category,
      filename,
      name: filename.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
      url,
      reference: filename.startsWith("reference-"),
    };
  })
  .filter(Boolean)
  .sort((a, b) => a.filename.localeCompare(b.filename));

export function getProjectImages(category) {
  return imageEntries.filter((image) => !category || image.category === category);
}

export function findProjectImage(category, keywords = [], strict = false) {
  const images = getProjectImages(category);
  if (!keywords.length) return images[0];

  const match = images.find((image) => {
    const filename = image.filename.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return keywords.some((keyword) =>
      filename.includes(keyword.toLowerCase().replace(/[^a-z0-9]+/g, "-")),
    );
  });

  return match ?? (strict ? undefined : images[0]);
}
