/**
 * Slike menija iz `src/imports/` — po folderima.
 * Američke palačinke: `Američke palacinke` ili `Americke palacinke`.
 * Vafl na štapiću: `Vafl na štapiću` ili `Vafl na stapicu`.
 */

type GlobMap = Record<string, string>;

function mergeGlobMaps(...maps: GlobMap[]): GlobMap {
  const out: GlobMap = {};
  for (const m of maps) Object.assign(out, m);
  return out;
}

function entriesToSortedImages(map: GlobMap): { src: string; fileName: string }[] {
  return Object.entries(map)
    .map(([path, src]) => ({
      src,
      fileName: path.split('/').pop() ?? path,
    }))
    .sort((a, b) => a.fileName.localeCompare(b.fileName, undefined, { numeric: true }));
}

/** Isti fajl iz dva foldera — zadrži prvi (preferira se `Američke palacinke`). */
function dedupeByFileName(items: { src: string; fileName: string }[]): { src: string; fileName: string }[] {
  const seen = new Set<string>();
  const out: { src: string; fileName: string }[] = [];
  for (const item of items) {
    if (seen.has(item.fileName)) continue;
    seen.add(item.fileName);
    out.push(item);
  }
  return out;
}

const americkeMap = mergeGlobMaps(
  import.meta.glob('../../imports/Američke palacinke/*.PNG', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
  import.meta.glob('../../imports/Američke palacinke/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
  import.meta.glob('../../imports/Americke palacinke/*.PNG', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
  import.meta.glob('../../imports/Americke palacinke/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
);

const belgijskiMap = mergeGlobMaps(
  import.meta.glob('../../imports/Belgijski/*.PNG', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
  import.meta.glob('../../imports/Belgijski/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
);

const miniMap = mergeGlobMaps(
  import.meta.glob('../../imports/Mini palacinke/*.PNG', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
  import.meta.glob('../../imports/Mini palacinke/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
);

const vaflMap = mergeGlobMaps(
  import.meta.glob('../../imports/Vafl na štapiću/*.PNG', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
  import.meta.glob('../../imports/Vafl na štapiću/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
  import.meta.glob('../../imports/Vafl na stapicu/*.PNG', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
  import.meta.glob('../../imports/Vafl na stapicu/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as GlobMap,
);

const americkeImages = dedupeByFileName(entriesToSortedImages(americkeMap));
const americkePool = americkeImages.map((x) => x.src);
const belgijskiPool = entriesToSortedImages(belgijskiMap).map((x) => x.src);
const miniPool = entriesToSortedImages(miniMap).map((x) => x.src);
const vaflImages = dedupeByFileName(entriesToSortedImages(vaflMap));
const vaflPool = vaflImages.map((x) => x.src);

/** Podrazumevana cena za stavke iz galerije Meni (nema pojedinačnih cena po slici u bazi). */
export const MENU_GALLERY_DEFAULT_PRICE_RSD = 850;

/** Čitljiv naziv proizvoda iz imena fajla (bez ekstenzije). */
export function menuImageDisplayName(fileName: string): string {
  const base = fileName
    .replace(/\.[^.]+$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\+/g, ' ')
    .trim();
  if (!base) return fileName;
  return base
    .split(/\s+/)
    .map((word) => word.charAt(0).toLocaleUpperCase('sr-Latn') + word.slice(1).toLocaleLowerCase('sr-Latn'))
    .join(' ');
}

/** Galerija za stranicu Meni — naslov foldera (Američke sa č). */
export const menuFolderGalleries: { folderTitle: string; images: { src: string; fileName: string }[] }[] = [
  { folderTitle: 'Američke palacinke', images: americkeImages },
  { folderTitle: 'Belgijski', images: entriesToSortedImages(belgijskiMap) },
  { folderTitle: 'Mini palacinke', images: entriesToSortedImages(miniMap) },
  { folderTitle: 'Vafl na štapiću', images: vaflImages },
];

/** Redosled za krem / posip / dodatke u menuData. */
export const menuImagePool: string[] = [...belgijskiPool, ...miniPool, ...vaflPool, ...americkePool];

let poolIndex = 0;
export const nextMenuPoolImage = () => menuImagePool[poolIndex++ % menuImagePool.length];

const pickFirst = (pool: string[]) => pool[0] ?? '';

/** Korak 1 — reprezentativna slika po folderu. */
export const step1ImageByProductId: Record<string, string> = {
  'waffle-mini': pickFirst(miniPool),
  'waffle-veliki': pickFirst(belgijskiPool),
  'waffle-gold': pickFirst(vaflPool),
  'burger-buns': pickFirst(americkePool),
};
