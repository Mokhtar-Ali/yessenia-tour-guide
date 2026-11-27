import type { Locale } from "@/lib/i18n";

type Localized = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;

export type Tour = {
  slug: string;
  name: Localized;
  summary: Localized;
  description: Localized;
  category: Localized;
  /** Price per tour in USD, the same for any group size up to maxGuests */
  priceUsd: number;
  durationHours: number;
  maxGuests: number;
  meetingPoint: Localized;
  included: LocalizedList;
  highlights: LocalizedList;
  /** Path under /public, e.g. /images/tours/comuna-13.jpg. Falls back to a burgundy gradient when empty. */
  image?: string;
  featured?: boolean;
};

/**
 * PLACEHOLDER DATA. Replace with the Airtable export.
 * Plan: export the Airtable table to CSV, then run `npm run import:tours` (to be added)
 * to regenerate this file. Prices, names and descriptions below are examples only.
 */
export const tours: Tour[] = [
  {
    slug: "comuna-13-graffiti-tour",
    name: { en: "Comuna 13 Graffiti Tour", es: "Tour de Grafiti Comuna 13" },
    summary: {
      en: "Street art, escalators and stories of transformation.",
      es: "Arte urbano, escaleras eléctricas e historias de transformación.",
    },
    description: {
      en: "Walk through one of Medellín's most inspiring neighborhoods with a local guide. Ride the outdoor escalators, see the murals up close and hear the stories behind them from someone who knows the neighborhood.",
      es: "Recorre uno de los barrios más inspiradores de Medellín con una guía local. Sube por las escaleras eléctricas al aire libre, mira los murales de cerca y escucha las historias detrás de ellos de alguien que conoce el barrio.",
    },
    category: { en: "City & Culture", es: "Ciudad y Cultura" },
    priceUsd: 120,
    durationHours: 4,
    maxGuests: 12,
    meetingPoint: { en: "El Poblado, hotel pickup", es: "El Poblado, recogida en hotel" },
    included: {
      en: ["Local guide", "Metro tickets", "Bottled water"],
      es: ["Guía local", "Tiquetes de metro", "Agua embotellada"],
    },
    highlights: {
      en: ["Outdoor escalators", "Street art stories", "Local snacks"],
      es: ["Escaleras eléctricas al aire libre", "Historias del arte urbano", "Snacks locales"],
    },
    featured: true,
  },
  {
    slug: "guatape-and-la-piedra",
    name: { en: "Guatapé & El Peñón", es: "Guatapé y El Peñón" },
    summary: {
      en: "Colorful town, lake views and the famous rock.",
      es: "Pueblo colorido, vistas al lago y la famosa piedra.",
    },
    description: {
      en: "A full day trip to Guatapé with transport and a local guide. Enjoy the colorful streets of the town, the lake views and the climb up the famous rock, with time to eat and take photos along the way.",
      es: "Una excursión de día completo a Guatapé con transporte y guía local. Disfruta las calles coloridas del pueblo, las vistas al lago y la subida a la famosa piedra, con tiempo para comer y tomar fotos en el camino.",
    },
    category: { en: "Day Trips", es: "Excursiones" },
    priceUsd: 180,
    durationHours: 10,
    maxGuests: 10,
    meetingPoint: { en: "El Poblado, hotel pickup", es: "El Poblado, recogida en hotel" },
    included: {
      en: ["Private transport", "Local guide", "Breakfast"],
      es: ["Transporte privado", "Guía local", "Desayuno"],
    },
    highlights: {
      en: ["Climb the rock", "Boat ride option", "Colorful streets"],
      es: ["Sube la piedra", "Opción de paseo en bote", "Calles coloridas"],
    },
    featured: true,
  },
  {
    slug: "coffee-farm-experience",
    name: { en: "Coffee Farm Experience", es: "Experiencia en Finca Cafetera" },
    summary: {
      en: "From bean to cup on a working farm.",
      es: "Del grano a la taza en una finca real.",
    },
    description: {
      en: "Learn how Colombian coffee is grown, processed and brewed. Walk the farm, pick your own beans and finish with a tasting of freshly made coffee in the countryside.",
      es: "Aprende cómo se cultiva, procesa y prepara el café colombiano. Recorre la finca, recoge tus propios granos y termina con una cata de café recién preparado en el campo.",
    },
    category: { en: "Food & Drink", es: "Gastronomía" },
    priceUsd: 150,
    durationHours: 6,
    maxGuests: 10,
    meetingPoint: { en: "El Poblado, hotel pickup", es: "El Poblado, recogida en hotel" },
    included: {
      en: ["Transport", "Farm tour", "Coffee tasting"],
      es: ["Transporte", "Recorrido por la finca", "Cata de café"],
    },
    highlights: {
      en: ["Pick your own beans", "Tasting session", "Lunch option"],
      es: ["Recoge tus granos", "Sesión de cata", "Opción de almuerzo"],
    },
    featured: true,
  },
  {
    slug: "medellin-food-tour",
    name: { en: "Medellín Food Tour", es: "Tour Gastronómico de Medellín" },
    summary: {
      en: "Taste local flavors from markets to hidden kitchens.",
      es: "Prueba sabores locales desde plazas de mercado hasta cocinas escondidas.",
    },
    description: {
      en: "A guided tasting walk through the city's best-loved food spots. Try traditional dishes, fresh fruit and local sweets while learning the story behind each one.",
      es: "Un recorrido guiado de degustación por los sitios de comida más queridos de la ciudad. Prueba platos tradicionales, fruta fresca y dulces locales mientras conoces la historia de cada uno.",
    },
    category: { en: "Food & Drink", es: "Gastronomía" },
    priceUsd: 140,
    durationHours: 4,
    maxGuests: 8,
    meetingPoint: { en: "Centro, meeting spot shared after booking", es: "Centro, punto de encuentro compartido tras reservar" },
    included: {
      en: ["Local guide", "All tastings", "Drinks"],
      es: ["Guía local", "Todas las degustaciones", "Bebidas"],
    },
    highlights: {
      en: ["Traditional market", "Street food", "Local sweets"],
      es: ["Plaza de mercado tradicional", "Comida callejera", "Dulces locales"],
    },
  },
  {
    slug: "city-history-and-botero",
    name: { en: "City History & Botero", es: "Historia de la Ciudad y Botero" },
    summary: {
      en: "Downtown landmarks, art and the story of Medellín.",
      es: "Lugares del centro, arte y la historia de Medellín.",
    },
    description: {
      en: "Explore the heart of the city and its most famous sculptures. Learn how Medellín grew and changed, with plenty of stops for photos and stories along the way.",
      es: "Explora el corazón de la ciudad y sus esculturas más famosas. Conoce cómo creció y cambió Medellín, con muchas paradas para fotos e historias en el camino.",
    },
    category: { en: "City & Culture", es: "Ciudad y Cultura" },
    priceUsd: 120,
    durationHours: 3,
    maxGuests: 12,
    meetingPoint: { en: "Plaza Botero", es: "Plaza Botero" },
    included: {
      en: ["Local guide", "Metro tickets"],
      es: ["Guía local", "Tiquetes de metro"],
    },
    highlights: {
      en: ["Botero sculptures", "Historic center", "Local stories"],
      es: ["Esculturas de Botero", "Centro histórico", "Historias locales"],
    },
  },
  {
    slug: "medellin-nightlife-tour",
    name: { en: "Medellín Nightlife Tour", es: "Tour de Vida Nocturna de Medellín" },
    summary: {
      en: "Go out in El Poblado safely, with a guide who knows the scene.",
      es: "Sal por El Poblado con seguridad, con una guía que conoce el ambiente.",
    },
    description: {
      en: "A guided night out with Yessenia: the best spots for music, drinks and dancing, with safe rides between stops and a local who makes sure you have a great time.",
      es: "Una noche guiada con Yessenia: los mejores sitios para música, tragos y baile, con transporte seguro entre paradas y una local que se asegura de que la pases genial.",
    },
    category: { en: "Nightlife", es: "Vida nocturna" },
    priceUsd: 90,
    durationHours: 5,
    maxGuests: 10,
    meetingPoint: { en: "El Poblado, shared after booking", es: "El Poblado, compartido tras reservar" },
    included: {
      en: ["Local guide", "Safe rides between stops", "Entry to the venues"],
      es: ["Guía local", "Transporte seguro entre paradas", "Entrada a los lugares"],
    },
    highlights: {
      en: ["Local bars and music", "Dancing", "Safe from start to finish"],
      es: ["Bares y música local", "Baile", "Seguro de principio a fin"],
    },
    featured: true,
  },
  {
    slug: "salsa-night-out",
    name: { en: "Salsa Night Out", es: "Noche de Salsa" },
    summary: {
      en: "Learn a few steps, then dance the night away.",
      es: "Aprende unos pasos y baila toda la noche.",
    },
    description: {
      en: "Start with a short salsa lesson, then head out with Yessenia to a local dance spot. No experience needed, just good energy.",
      es: "Empieza con una clase corta de salsa y sal con Yessenia a un sitio de baile local. No necesitas experiencia, solo buena energía.",
    },
    category: { en: "Nightlife", es: "Vida nocturna" },
    priceUsd: 80,
    durationHours: 4,
    maxGuests: 10,
    meetingPoint: { en: "El Poblado, shared after booking", es: "El Poblado, compartido tras reservar" },
    included: {
      en: ["Local guide", "Salsa lesson", "Safe ride back"],
      es: ["Guía local", "Clase de salsa", "Transporte seguro de regreso"],
    },
    highlights: {
      en: ["Beginner-friendly lesson", "Local dance spot", "Safe ride back"],
      es: ["Clase para principiantes", "Sitio de baile local", "Regreso seguro"],
    },
  },
];

export function getTour(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}

export function getFeaturedTours(): Tour[] {
  const featured = tours.filter((tour) => tour.featured);
  return featured.length > 0 ? featured : tours.slice(0, 3);
}

export function getCategories(locale: Locale): string[] {
  return Array.from(new Set(tours.map((tour) => tour.category[locale])));
}
