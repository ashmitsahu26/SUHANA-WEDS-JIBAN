export interface WeddingPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  orientation: "portrait" | "landscape";
}

export const WEDDING_DETAILS = {
  bride: {
    name: "Suhana",
    parentsLine: "Daughter of Mrs. Nirupama Mund and Mr. Ajit Mund",
    mother: "Mrs. Nirupama Mund",
    father: "Mr. Ajit Mund",
  },
  groom: {
    name: "Jiban",
    parentsLine: "Son of Mrs. Smita Rani Das and Mr. Jahar Lal Das",
    mother: "Mrs. Smita Rani Das",
    father: "Mr. Jahar Lal Das",
  },
  dateDisplay: "14 December 2026",
  dayDisplay: "Monday",
  timeDisplay: "12 PM onwards",
  venueName: "MM Royal Palace",
  venueCity: "Bhawanipatna",
  fullVenue: "MM Royal Palace, Bhawanipatna",
  // 14 December 2026, 12:00 PM IST (+05:30)
  isoDateTime: "2026-12-14T12:00:00+05:30",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=MM+Royal+Palace,+Bhawanipatna",
} as const;

export const FEATURED_PHOTOS = {
  hero: "/images/photos/media_1797100877447_f94e1c4b.jpg",
  bride: "/images/photos/media_1797100877425_9f48ee47.jpg",
  groom: "/images/photos/media_1797100877433_051af066.jpg",
  finale: "/images/photos/media_1797100877412_397e678f.jpg",
} as const;

export const WEDDING_PHOTOS: WeddingPhoto[] = [
  {
    id: "royal-arches",
    src: "/images/photos/media_1797100877447_f94e1c4b.jpg",
    alt: "Suhana and Jiban standing together beneath carved heritage arches",
    caption: "Beneath Carved Arches",
    width: 1024,
    height: 767,
    orientation: "landscape",
  },
  {
    id: "garden-laughter",
    src: "/images/photos/media_1797100877368_b69e8082.jpg",
    alt: "Suhana and Jiban smiling together surrounded by garden blooms",
    caption: "Laughter in Full Bloom",
    width: 576,
    height: 1024,
    orientation: "portrait",
  },
  {
    id: "picnic-story",
    src: "/images/photos/media_1797100877388_165fd17b.jpg",
    alt: "Suhana and Jiban sharing a book beneath tall trees",
    caption: "Chapters Shared Together",
    width: 576,
    height: 1024,
    orientation: "portrait",
  },
  {
    id: "evening-bonfire",
    src: "/images/photos/media_1797100877412_397e678f.jpg",
    alt: "Suhana and Jiban beside a warm evening bonfire",
    caption: "Warmth by the Fire",
    width: 1024,
    height: 576,
    orientation: "landscape",
  },
  {
    id: "bride-blooms",
    src: "/images/photos/media_1797100877425_9f48ee47.jpg",
    alt: "Suhana smiling surrounded by vibrant flowers",
    caption: "Suhana",
    width: 576,
    height: 1024,
    orientation: "portrait",
  },
  {
    id: "groom-portrait",
    src: "/images/photos/media_1797100877433_051af066.jpg",
    alt: "Portrait of Jiban",
    caption: "Jiban",
    width: 576,
    height: 1024,
    orientation: "portrait",
  },
  {
    id: "quiet-pages",
    src: "/images/photos/media_1797100877364_6b41afb8.jpg",
    alt: "Suhana and Jiban reading together on an afternoon picnic",
    caption: "Quiet Pages Together",
    width: 576,
    height: 1024,
    orientation: "portrait",
  },
  {
    id: "vintage-journey",
    src: "/images/photos/media_1797100877364_dee2b084.jpg",
    alt: "Suhana and Jiban smiling beside a classic vintage car",
    caption: "Joyful Journeys",
    width: 560,
    height: 1024,
    orientation: "portrait",
  },
];
