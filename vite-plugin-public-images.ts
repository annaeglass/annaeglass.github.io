import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

/**
 * Exposes `virtual:public-images`, which lists image files in /public so the
 * site can show whatever is in a folder without hard-coding file names.
 *
 *   art           → every image in public/art
 *   dataHumanism  → { [folderName]: images in public/data-humanism/<folderName> }
 *
 * Paths are relative to /public (e.g. "art/paint_1.JPG") and sorted
 * alphabetically, with numbers in natural order (paint_2 before paint_10).
 * Adding, removing, or renaming a file reloads the dev preview.
 */
const VIRTUAL_ID = "virtual:public-images";
const RESOLVED_ID = "\0" + VIRTUAL_ID;
const IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif|svg)$/i;

const byName = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

function listImages(dir: string, prefix: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXT.test(entry.name))
    .map((entry) => entry.name)
    .sort(byName)
    .map((name) => `${prefix}/${name}`);
}

function listSubfolders(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort(byName);
}

export default function publicImages(): Plugin {
  let publicDir = "";

  return {
    name: "public-images",
    configResolved(config) {
      publicDir = config.publicDir;
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id !== RESOLVED_ID) return;
      const art = listImages(path.join(publicDir, "art"), "art");
      const dhRoot = path.join(publicDir, "data-humanism");
      const dataHumanism = Object.fromEntries(
        listSubfolders(dhRoot).map((folder) => [
          folder,
          listImages(path.join(dhRoot, folder), `data-humanism/${folder}`),
        ]),
      );
      return `export const art = ${JSON.stringify(art)};\nexport const dataHumanism = ${JSON.stringify(dataHumanism)};\n`;
    },
    configureServer(server) {
      const watched = [path.join(publicDir, "art"), path.join(publicDir, "data-humanism")];
      const refresh = (file: string) => {
        if (!watched.some((dir) => file.startsWith(dir))) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.add(watched);
      for (const event of ["add", "unlink", "addDir", "unlinkDir"] as const) {
        server.watcher.on(event, refresh);
      }
    },
  };
}
