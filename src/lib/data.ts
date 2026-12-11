import { CLIENT_GRAND_TOURS } from "./client-tours";
import { CLIENT_TOURS_4_6 } from "./client-tours-4-6";
import { TOUR_7 } from "./tour-7";
import { TOUR_8 } from "./tour-8";
import { TOUR_9 } from "./tour-9";
import { IMAGES } from "./images";
export { IMAGES };

export interface Tour {
  id: string;
  slug: string;
  title: string;
  category: "grand-tours" | "desert-tours" | "luxury-tours" | "day-trips" | "activities";
  departureCity: "Marrakech" | "Casablanca" | "Tangier" | "Fes";
  durationDays: number;
  durationNights?: number;
  // No fixed price is supplied for client-sourced tours — use personalized quote wording.
  priceUSD?: number;
  originalPriceUSD?: number;
  rating?: number;
  reviewCount?: number;
  maxGroupSize: number;
  heroImage: string;
  gallery: string[];
  overview: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    mealPlan?: string;
    accommodation?: string;
  }[];
  included: string[];
  excluded: string[];
  // Categorized inclusions (Accommodation / Guide / Meals / Transport / Activities / Additional).
  // Specific tour exceptions override generic FAQ inclusions where they differ.
  inclusionCategories?: { label: string; items: string[] }[];
  customizationNote?: string;
  faqs: { question: string; answer: string }[];
}

export interface ServiceArea {
  id: string;
  slug: string;
  name: string;
  region: string;
  tagline: string;
  heroImage: string;
  description: string;
  popularTours: string[]; // tour slugs
  topAttractions: string[];
  faqs: { question: string; answer: string }[];
  coordinates: { lat: number; lng: number };
}

// Client-sourced tours live in focused modules to keep this file manageable.
// Display order: Tour 1 (8-Day Discover Morocco) first, then the 8-Day Imperial
// Cities tour second, followed by the remaining tours in their original order.
const tour1 = CLIENT_GRAND_TOURS.find((t) => t.id === "1")!;
const imperialCities = CLIENT_TOURS_4_6.find((t) => t.id === "5")!;
const remainingGrand = CLIENT_GRAND_TOURS.filter((t) => t.id !== "1");
const remainingTours46 = CLIENT_TOURS_4_6.filter((t) => t.id !== "5");

export const TOURS_DATA: Tour[] = [
  tour1,
  imperialCities,
  ...remainingGrand,
  ...remainingTours46,
  TOUR_7,
  TOUR_8,
  TOUR_9,
];

export const SERVICE_AREAS_DATA: ServiceArea[] = [
  {
    id: "1",
    slug: "marrakech",
    name: "Marrakech",
    region: "Marrakech-Safi",
    tagline: "The Red City – Gateway to the High Atlas & Sahara Desert",
    heroImage: IMAGES.riad,
    description:
      "Marrakech is Morocco’s vibrant cultural center, world-famous for its bustling Jemaa el-Fnaa square, ancient Medina palaces, lush Majorelle Garden, and immediate access to High Atlas day trips and Sahara desert expeditions.",
    popularTours: [
      "8-days-discover-morocco-tour-casablanca-to-marrakech",
      "11-days-private-luxury-moroccan-tour-from-casablanca",
      "14-day-private-morocco-grand-tour-from-casablanca",
    ],
    topAttractions: [
      "Jemaa el-Fnaa Square",
      "Jardin Majorelle & Yves Saint Laurent Museum",
      "Bahia Palace",
      "Koutoubia Mosque",
      "Agafay Desert",
    ],
    faqs: [
      {
        question: "What is the best time to visit Marrakech?",
        answer:
          "Spring (March-May) and Autumn (September-November) offer warm pleasant temperatures ideal for sightseeing and desert trips.",
      },
    ],
    coordinates: { lat: 31.6295, lng: -7.9811 },
  },
  {
    id: "2",
    slug: "casablanca",
    name: "Casablanca",
    region: "Casablanca-Settat",
    tagline: "Morocco’s Cosmopolitan Economic Capital & Oceanfront Metropolis",
    heroImage: IMAGES.casablanca,
    description:
      "Casablanca blends modern Moroccan architecture with Atlantic ocean charm. It is home to the architectural marvel Hassan II Mosque and serves as the primary international entry hub for grand Morocco tours.",
    popularTours: [
      "8-days-discover-morocco-tour-casablanca-to-marrakech",
      "10-days-classic-private-morocco-tour-from-casablanca",
      "16-day-grand-morocco-private-tour-from-casablanca",
    ],
    topAttractions: [
      "Hassan II Mosque",
      "Corniche Ain Diab waterfront",
      "Habous Quarter (New Medina)",
      "Rick’s Café",
    ],
    faqs: [
      {
        question: "Do you offer pickup directly from Casablanca Airport (CMN)?",
        answer: "Yes! We offer 24/7 airport meet-and-greet transfers in luxury private vehicles.",
      },
    ],
    coordinates: { lat: 33.5731, lng: -7.5898 },
  },
  {
    id: "3",
    slug: "fes",
    name: "Fes",
    region: "Fes-Meknes",
    tagline: "The Spiritual & Intellectual Heart of Morocco",
    heroImage: IMAGES.riad,
    description:
      "Fes boasts the world’s largest car-free urban zone in Fes el-Bali. Famous for ancient tanneries, intricate tilework, medieval Islamic universities, and authentic Moroccan artisan traditions.",
    popularTours: [
      "8-days-discover-morocco-tour-casablanca-to-marrakech",
      "9-days-private-morocco-tour-imperial-cities-sahara-mountains",
    ],
    topAttractions: [
      "Chouara Tanneries",
      "Al-Qarawiyyin University",
      "Bou Inania Madrasa",
      "Bab Bou Jeloud (Blue Gate)",
    ],
    faqs: [
      {
        question: "Why do I need a local guide in Fes?",
        answer:
          "With over 9,000 winding alleyways, an official licensed historian guide is essential to navigate safely and uncover hidden historical treasures.",
      },
    ],
    coordinates: { lat: 34.0331, lng: -5.0003 },
  },
  {
    id: "4",
    slug: "merzouga-sahara",
    name: "Merzouga & Erg Chebbi Sahara",
    region: "Draa-Tafilalet",
    tagline: "Majestic Golden Dunes & VIP Glamping Under the Stars",
    heroImage: IMAGES.desert,
    description:
      "Merzouga is the gateway to Erg Chebbi, giant wind-sculpted sand dunes rising over 150 meters high. Experience sunset camel rides, 4x4 dune quad biking, Berber music around campfire, and 5-star luxury desert glamping.",
    popularTours: [
      "10-days-classic-private-morocco-tour-from-casablanca",
      "8-days-discover-morocco-tour-casablanca-to-marrakech",
    ],
    topAttractions: [
      "Erg Chebbi Dunes",
      "Khamlia Village Gnawa Music",
      "Dayet Srji Flamingo Lake",
      "Nomad Desert Settlements",
    ],
    faqs: [
      {
        question: "Are there bathroom facilities in the desert camp?",
        answer:
          "Yes! Morocco Flawless luxury desert camps feature private en-suite bathrooms with hot running water, ceramic flush toilets, and vanity sinks.",
      },
    ],
    coordinates: { lat: 31.0993, lng: -4.0117 },
  },
  {
    id: "5",
    slug: "tangier",
    name: "Tangier",
    region: "Tanger-Tetouan-Al Hoceima",
    tagline: "The Gateway to Africa Where Atlantic Meets Mediterranean",
    heroImage: IMAGES.chefchaouen,
    description:
      "Tangier is a historic port city at the Strait of Gibraltar. Known for literary heritage, Cap Spartel ocean views, Hercules Caves, and easy ferry connections to Spain.",
    popularTours: ["13-day-private-jewish-heritage-tour-of-morocco"],
    topAttractions: ["Caves of Hercules", "Cap Spartel", "Kasbah Museum", "Grand Socco Square"],
    faqs: [
      {
        question: "Can you pick us up from Spain ferry arrivals in Tangier Port?",
        answer: "Yes, we pick up from both Tangier Med and Tangier Ville port terminals.",
      },
    ],
    coordinates: { lat: 35.7595, lng: -5.834 },
  },
];
