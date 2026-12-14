export function sanitizePlainText(value: string, maxLen = 4000): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");
  if (/^data:image\/(png|jpeg|jpg|webp|avif|gif);base64,/i.test(trimmed)) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidDocId(id: unknown): id is string {
  return (
    typeof id === "string" &&
    id.length > 0 &&
    id.length <= 128 &&
    !id.includes("/") &&
    !id.includes("..")
  );
}

const URL_FIELDS = new Set([
  "coverImage",
  "imageUrl",
  "thumbnailUrl",
  "thumbnail",
  "videoUrl",
  "liveUrl",
  "githubUrl",
  "referenceUrl",
  "portraitUrl",
  "portfolioUrl",
  "ogImage",
  "canonicalUrl",
  "photo",
]);

export function sanitizeCrudPayload(
  input: Record<string, unknown>
): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (key === "createdAt" || key === "updatedAt" || key === "uid") continue;
    if (typeof value === "string") {
      if (URL_FIELDS.has(key)) {
        if (!isSafeUrl(value)) {
          throw new Error(`Unsafe URL rejected for field "${key}".`);
        }
        clean[key] = value.trim();
      } else {
        clean[key] = sanitizePlainText(value, key === "content" ? 50000 : 5000);
      }
    } else if (Array.isArray(value)) {
      clean[key] = value.map((item) => {
        if (typeof item === "string") {
          if (key === "gallery" && !isSafeUrl(item)) {
            throw new Error("Unsafe URL rejected in gallery.");
          }
          return key === "gallery" ? item.trim() : sanitizePlainText(item, 500);
        }
        if (item && typeof item === "object") {
          return sanitizeCrudPayload(item as Record<string, unknown>);
        }
        return item;
      });
    } else if (value && typeof value === "object") {
      clean[key] = sanitizeCrudPayload(value as Record<string, unknown>);
    } else {
      clean[key] = value;
    }
  }
  return clean;
}
