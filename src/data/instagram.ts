/** Yessenia's Instagram profile and the posts to feature. */
export const INSTAGRAM_URL = "https://www.instagram.com/sayyesmedellin/";

export type InstagramPost = {
  /** The part of the post link after /p/ */
  code: string;
  /** File name of the photo in the R2 bucket. The grid only shows posts that have one. */
  image?: string;
  alt?: string;
};

export const instagramPosts: InstagramPost[] = [
  { code: "DVw_S8ikU6O", alt: "Yessenia talks about planning a trip to Medellín" },
  { code: "DexQb4jp-Mb" },
  { code: "Dd2adNzlU8H" },
  { code: "DefnCJEkQhC" },
  { code: "DgJV-3gFTxY" },
  { code: "DgGx252lfLX" },
  { code: "DgBc0hGlZkk" },
  { code: "Dfn21MpFemP" },
  { code: "Df3MxEHFR-H" },
  { code: "Dce_9-4lRI4" },
  { code: "DbzWF5-lYcP" },
  { code: "DbEsHWKlYwc" },
  { code: "DZTAK-glAQK" },
];
