import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

const publicFile = (path: string) => join(process.cwd(), "public", path);

/** A studio photo's address once it has been placed in public/generated, otherwise null (checked when the page is built). */
export const generatedPhoto = (id: string) => {
  const path = `/generated/${id}.webp`;
  const file = publicFile(path);
  return existsSync(file) ? `${path}?v=${Math.round(statSync(file).mtimeMs / 1000)}` : null;
};

/** Same, for next/image (which rejects query strings), with the picture to use until the photo exists. */
export const photoOr = (id: string, fallback: string) => generatedPhoto(id)?.split("?")[0] ?? fallback;

/**
 * App installers are too large for git and for most static hosts. Set NEXT_PUBLIC_APK_BASE_URL to where they
 * are hosted; without it the page uses public/downloads/apps when the file is there, and hides the button when not.
 */
export const appDownload = (file: string) => {
  const base = process.env.NEXT_PUBLIC_APK_BASE_URL?.replace(/\/$/, "");
  if (base) return `${base}/${file}`;
  return existsSync(publicFile(`/downloads/apps/${file}`)) ? `/downloads/apps/${file}` : null;
};
