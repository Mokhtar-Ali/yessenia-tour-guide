/** Public Cloudflare R2 bucket that holds Yessenia's photos and videos. */
export const MEDIA_BASE_URL = "https://pub-b9e425d0e6b3429eaa1387d324407f79.r2.dev";

/** Build a full URL for a file in the bucket, e.g. media("about me.jpeg"). Handles spaces and special characters. */
export function media(fileName: string): string {
  return `${MEDIA_BASE_URL}/${encodeURIComponent(fileName)}`;
}

/** Public URL of the cleopatra-solutions-media bucket, folder say-yes-medellin/tours, which holds the tour photos. */
export const TOUR_PHOTOS_BASE_URL = "https://pub-ec6b76c0eef842d1bd7d65492c044988.r2.dev/say-yes-medellin/tours";

/** Full URL of a tour photo, e.g. tourPhoto("pueblito-paisa-medellin-cover.jpg"). */
export function tourPhoto(fileName: string): string {
  return `${TOUR_PHOTOS_BASE_URL}/${encodeURIComponent(fileName)}`;
}

/** Public URL of the say-yes-medellin folder in the cleopatra-solutions-media bucket: her About photo and the share images. */
export const SITE_PHOTOS_BASE_URL = "https://pub-ec6b76c0eef842d1bd7d65492c044988.r2.dev/say-yes-medellin";

/** Full URL of a file in that folder, e.g. sitePhoto("about me.jpeg"). */
export function sitePhoto(fileName: string): string {
  return `${SITE_PHOTOS_BASE_URL}/${encodeURIComponent(fileName)}`;
}
