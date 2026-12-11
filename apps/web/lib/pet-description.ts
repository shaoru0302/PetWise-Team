const PREVIEW_LENGTH = 320;

export function getDescriptionPreview(description: string) {
  if (description.length <= PREVIEW_LENGTH) {
    return null;
  }

  const wordBoundary = description.lastIndexOf(" ", PREVIEW_LENGTH);
  const previewEnd =
    wordBoundary >= PREVIEW_LENGTH * 0.8 ? wordBoundary : PREVIEW_LENGTH;

  return {
    preview: description.slice(0, previewEnd).trimEnd(),
    remainder: description.slice(previewEnd).trimStart(),
  };
}
