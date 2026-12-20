import { partyGallery, partyTitle, dormGallery, timaGallery } from "./publicGalleries";
import { mediaItems, normalizeMediaItem, selectPublicMedia, type MediaLibraryItem } from "./mediaLibrary";
import { works, type Work } from "./works";
import { brandEditorialEntries, type BrandEditorialEntry } from "./brandEditorial";

/** Opted-in brand albums share their source images; never copy them into mediaItems. */
export function brandMediaItems(entries: BrandEditorialEntry[]): MediaLibraryItem[] {
  return entries.filter((entry) => entry.mediaAlbum).flatMap((entry) => entry.images.map((image, index) => ({
    id: `brand:${entry.id}:${image.url}`,
    type: "image",
    visibility: "public",
    url: image.url,
    fileName: image.url.split('/').pop(),
    category: "Brand / Editorial",
    album: entry.mediaAlbum,
    relatedType: "brand",
    relatedId: entry.id,
    relatedTitle: entry.title,
    publishedDate: image.publishedDate,
    date: image.publishedDate ?? entry.date,
    source: image.source,
    sourceUrl: image.sourceUrl,
    caption: image.alt,
    tags: index === 0 ? ["Cover"] : [],
    thumbnailFit: "contain",
  })));
}

/** Resolve explicit work IDs/slugs only; similar titles never establish a relationship. */
export function normalizeMusicAlbum(item: MediaLibraryItem, entries: Work[] = works) {
  if (item.category !== "Music" || item.relatedType !== "work" || !item.relatedId) return normalizeMediaItem(item);
  const matches = entries.filter((work) => work.category === "音樂" &&
    (work.id === item.relatedId || work.href?.split("/").filter(Boolean).pop() === item.relatedId));
  if (matches.length !== 1) return normalizeMediaItem(item);
  const work = matches[0];
  return normalizeMediaItem({
    ...item,
    relatedId: work.id ?? work.href?.split("/").filter(Boolean).pop(),
    relatedTitle: work.title,
    album: work.mediaAlbum ?? work.title,
  });
}

/** Derive from the original works; never persist copies in the manual catalog. */
export function musicMediaItems(entries: Work[]): MediaLibraryItem[] {
  return entries.filter((work) => work.category === "音樂").flatMap((work) => {
    const relatedId = work.id ?? work.href?.split("/").filter(Boolean).pop();
    const images = [...(work.images ?? [])];
    if (work.cover && !images.some((image) => image.src === work.cover?.src)) {
      // Match MusicWorkDetail's source fallback, without its media-URL fallback.
      const source = work.images?.[0]?.source ?? work.officialSources?.[0]?.displayName;
      const sourceUrl = work.images?.[0]?.sourceUrl ?? work.officialSources?.[0]?.url;
      images.unshift({ ...work.cover, source: source ?? "", sourceUrl: sourceUrl ?? "" });
    }
    return images.map((image) => ({
      id: `music:${relatedId ?? work.title}:${image.src}`,
      type: "image",
      date: work.releaseDate ?? work.date.replaceAll(".", "-"),
      publishedDate: image.publishedDate,
      tags: image.tags,
      category: "Music",
      album: work.mediaAlbum ?? work.title,
      relatedType: "work",
      relatedId,
      relatedTitle: work.title,
      visibility: "public",
      url: image.src,
      fileName: image.src.split("/").pop(),
      source: image.source || undefined,
      // Legacy work records may use the asset itself as attribution; do not publish that link.
      sourceUrl: image.sourceUrl && image.sourceUrl !== image.src && image.sourceUrl !== work.cover?.src ? image.sourceUrl : undefined,
      caption: image.alt,
    }));
  });
}

/** URL or explicit ID identifies a duplicate; filenames and storage keys do not. */
export function deduplicateMedia(items: MediaLibraryItem[]): MediaLibraryItem[] {
  const groups: { entries: MediaLibraryItem[]; keys: Set<string> }[] = [];
  const byKey = new Map<string, typeof groups[number]>();
  for (const item of items) {
    const url = item.url ?? item.imageUrl;
    const keys = [url ? `url:${url}` : undefined, item.id ? `id:${item.id}` : undefined].filter((key): key is string => !!key);
    const matches = [...new Set(keys.map((key) => byKey.get(key)).filter((group): group is typeof groups[number] => !!group))];
    const group = matches[0] ?? { entries: [], keys: new Set<string>() };
    if (!matches.length) groups.push(group);
    for (const other of matches.slice(1)) {
      group.entries.push(...other.entries);
      for (const key of other.keys) { group.keys.add(key); byKey.set(key, group); }
      groups.splice(groups.indexOf(other), 1);
    }
    group.entries.push(item);
    for (const key of keys) { group.keys.add(key); byKey.set(key, group); }
  }
  return groups.map((group) => {
    // A restricted/manual record must never be promoted to public by a derived duplicate.
    return group.entries.find((item) => item.visibility !== "public") ?? group.entries[0];
  });
}

/** Add future source adapters here, keeping both pages on the same aggregation path. */
export function buildMediaIndex(manual: MediaLibraryItem[], musicWorks: Work[], brands: BrandEditorialEntry[] = []) {
  return deduplicateMedia([...manual, ...musicMediaItems(musicWorks), ...brandMediaItems(brands)]).map((item) => normalizeMusicAlbum(item, musicWorks));
}

// Explicitly include published galleries only. Manual restrictions still win in deduplicateMedia.
const poster = works.find(work => work.id === "aiqingmanman")?.images
  ?.find(image => image.src.endsWith("/aiqingmanman2026-09-23-01.jpg"));
const publicPhotos: MediaLibraryItem[] = [
  ...partyGallery.map(photo => ({
    album: partyTitle, relatedId: "2026-crazy-party-macau",
    date: photo.publishedDate, eventDate: "2026-11-21",
    caption: photo.alt ?? photo.title, url: photo.image,
    source: photo.source, sourceUrl: photo.sourceUrl,
  })),
  ...dormGallery.map(photo => ({
    album: "《我們的宿舍》宿舍友情 Party", relatedId: "2026-our-dormitory-party",
    date: "2026-08-25", url: photo.image, caption: photo.alt,
    source: photo.source, sourceUrl: photo.sourceUrl,
  })),
  ...timaGallery.map(photo => ({
    album: "2026 TIMA 國際音樂大賞", relatedId: "2026-tima",
    date: "2026-08-23", url: photo.image,
    source: photo.source, sourceUrl: photo.sourceUrl,
  })),
].map(photo => ({
  ...photo, id: `event:${photo.url}`, visibility: "public", type: "image",
  category: "Event / Stage", relatedType: "event", thumbnailFit: "contain",
}));
if (poster) publicPhotos.push({
  id: "aiqingmanman-wang-zhicheng", visibility: "public", type: "image",
  album: "愛情慢慢", category: "Works", relatedType: "work", relatedId: "aiqingmanman",
  date: poster.publishedDate, url: poster.src, caption: poster.alt,
  source: poster.source, sourceUrl: poster.sourceUrl, thumbnailFit: "contain",
});

const aggregatedMedia = buildMediaIndex([...mediaItems, ...publicPhotos], works, brandEditorialEntries);
export const mediaIndex = import.meta.env.DEV ? aggregatedMedia : [];
// Filter strictly after dedupe, then explicitly project only public fields.
export const publicMediaIndex = selectPublicMedia(aggregatedMedia);
