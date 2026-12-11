/// <reference types="vite/client" />

declare module "virtual:public-images" {
  /** Images in public/art, alphabetical. Paths are relative to /public. */
  export const art: string[];
  /** Images in each public/data-humanism/<folder>, alphabetical. */
  export const dataHumanism: Record<string, string[]>;
}
