import type { Locale } from "@/lib/i18n";
import { tourPhoto } from "@/lib/media";

type Localized = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;

export type Tour = {
  slug: string;
  name: Localized;
  /** First line of Yessenia's description, shown as the tagline. */
  summary: Localized;
  /** The rest of her description. */
  description: Localized;
  /** All photos in order. The first four are the main ones and rotate on the tour card. */
  images: string[];
  /** Not provided by Yessenia yet: shown only when filled in. */
  category?: Localized;
  priceUsd?: number;
  durationHours?: number;
  maxGuests?: number;
  meetingPoint?: Localized;
  included?: LocalizedList;
  highlights?: LocalizedList;
};

/**
 * Photos are named <tour>-medellin-cover.jpg, <tour>-medellin-02.jpg, ... and live in the cleopatra-solutions-media R2 bucket (say-yes-medellin/tours),
 * not in this repo. To preview before they are uploaded, put the files in public/images/tours-local (git-ignored)
 * and set NEXT_PUBLIC_LOCAL_PHOTOS=1 in .env.local.
 */
function photos(fileBase: string, count: number): string[] {
  const local = process.env.NEXT_PUBLIC_LOCAL_PHOTOS === "1";
  return Array.from({ length: count }, (_, i) => {
    const name = `${fileBase}-${i === 0 ? "cover" : String(i + 1).padStart(2, "0")}.jpg`;
    return local ? `/images/tours-local/${name}` : tourPhoto(name);
  });
}

/**
 * Real tours from Yessenia (descriptions as she wrote them; Spanish translated for her review).
 * Still missing from her: price, hours, what is included, meeting point, group size.
 */
export const tours: Tour[] = [
  {
    slug: "comuna-13-graffiti-tour",
    name: { en: "Comuna 13 + Graffiti Tour", es: "Comuna 13 + Tour de Grafiti" },
    summary: {
      en: "Discover the powerful social transformation of Comuna 13 through its vibrant street art, outdoor escalators, and viewpoints.",
      es: "Descubre la poderosa transformación social de la Comuna 13 a través de su vibrante arte urbano, sus escaleras eléctricas al aire libre y sus miradores.",
    },
    description: {
      en: "A respectful, safe, and personal journey into one of Medellín's most inspiring stories.",
      es: "Un recorrido respetuoso, seguro y personal por una de las historias más inspiradoras de Medellín.",
    },
    images: photos("comuna-13-graffiti-tour-medellin", 7),
  },
  {
    slug: "pueblito-paisa",
    name: { en: "Pueblito Paisa", es: "Pueblito Paisa" },
    summary: {
      en: "A charming replica of a traditional Antioquian town on top of Cerro Nutibara.",
      es: "Una encantadora réplica de un pueblo tradicional antioqueño en la cima del Cerro Nutibara.",
    },
    description: {
      en: "Enjoy colonial-style architecture, panoramic views of Medellín, and a peaceful taste of authentic paisa culture.",
      es: "Disfruta de arquitectura de estilo colonial, vistas panorámicas de Medellín y un tranquilo sabor de la auténtica cultura paisa.",
    },
    images: photos("pueblito-paisa-medellin", 6),
  },
  {
    slug: "botanical-garden",
    name: { en: "Botanical Garden", es: "Jardín Botánico" },
    summary: {
      en: "A peaceful walk through one of Medellín's green lungs.",
      es: "Un paseo tranquilo por uno de los pulmones verdes de Medellín.",
    },
    description: {
      en: "Enjoy orchids, butterflies, lakes, and quiet spaces, ideal for nature lovers looking for calm inside the city.",
      es: "Disfruta de orquídeas, mariposas, lagos y espacios tranquilos, ideal para los amantes de la naturaleza que buscan calma dentro de la ciudad.",
    },
    images: photos("botanical-garden-medellin", 8),
  },
  {
    slug: "parque-arvi",
    name: { en: "Parque Arví", es: "Parque Arví" },
    summary: {
      en: "A natural reserve just outside the city, perfect for fresh air and nature.",
      es: "Una reserva natural a las afueras de la ciudad, perfecta para el aire fresco y la naturaleza.",
    },
    description: {
      en: "Enjoy walking trails, local markets, and a peaceful escape surrounded by mountains and green landscapes.",
      es: "Disfruta de senderos para caminar, mercados locales y un escape tranquilo rodeado de montañas y paisajes verdes.",
    },
    images: photos("parque-arvi-medellin", 9),
  },
  {
    slug: "barrio-prado",
    name: { en: "Barrio Prado", es: "Barrio Prado" },
    summary: {
      en: "A historic and elegant neighborhood known for its beautiful republican architecture, quiet streets, and cultural charm.",
      es: "Un barrio histórico y elegante, conocido por su hermosa arquitectura republicana, sus calles tranquilas y su encanto cultural.",
    },
    description: {
      en: "A refined side of Medellín that few visitors discover.",
      es: "Un lado refinado de Medellín que pocos visitantes descubren.",
    },
    images: photos("barrio-prado-medellin", 12),
  },
  {
    slug: "manrique-comuna-3",
    name: { en: "Manrique & Comuna 3", es: "Manrique y Comuna 3" },
    summary: {
      en: "An authentic local experience through one of Medellín's traditional hillside neighborhoods.",
      es: "Una auténtica experiencia local por uno de los barrios tradicionales de ladera de Medellín.",
    },
    description: {
      en: "Street art, viewpoints, everyday life, and real stories that show another face of the city.",
      es: "Arte urbano, miradores, vida cotidiana e historias reales que muestran otra cara de la ciudad.",
    },
    images: photos("manrique-comuna-3-medellin", 11),
  },
  {
    slug: "centro-medellin",
    name: { en: "Centro (Downtown Medellín)", es: "Centro de Medellín" },
    summary: {
      en: "Explore the historic heart of the city.",
      es: "Explora el corazón histórico de la ciudad.",
    },
    description: {
      en: "Museums, plazas, architecture, street life, and the energy of everyday Medellín in a guided and safe experience.",
      es: "Museos, plazas, arquitectura, vida de calle y la energía del Medellín de todos los días en una experiencia guiada y segura.",
    },
    images: photos("centro-downtown-medellin", 16),
  },
];

export function getTour(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}
