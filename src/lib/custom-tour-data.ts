import {
  Hotel,
  BedDouble,
  Compass,
  Plane,
  Users,
  UtensilsCrossed,
  CreditCard,
  XCircle,
} from "lucide-react";

export const ACCOMMODATION_TIERS = [
  {
    icon: Hotel,
    title: "Luxury 5-Star Hotels",
    description:
      "For travelers looking for an elevated experience, exceptional comfort, and premium facilities.",
  },
  {
    icon: BedDouble,
    title: "Premium 4-Star Hotels",
    description:
      "A comfortable option offering a higher level of comfort and quality while maintaining excellent value.",
  },
  {
    icon: Compass,
    title: "Comfortable 3-Star Hotels",
    description:
      "Clean, comfortable accommodations with the essential amenities needed for a relaxing stay.",
  },
];

export const EXPERIENCE_TYPES = [
  "A luxury private tour",
  "A comfortable mid-range experience",
  "A more budget-friendly journey",
];

export const KEY_DETAILS = [
  "How many days and nights you'll be in Morocco",
  "Your arrival and departure airports, along with approximate flight times if known",
  "The number of travelers and children's ages, if applicable",
  "The number of rooms required",
  "Your preferred accommodation style",
];

export const EXCLUSIONS = ["International airfare", "Travel insurance", "Tips and gratuities"];

export const INCLUDED_BLOCKS = [
  {
    icon: Plane,
    title: "Airport-to-Airport Service",
    description:
      "Your private journey begins and ends at the airport. We'll meet you upon arrival and arrange smooth transfers to the end of your trip, giving you peace of mind throughout your journey. We take care of all the logistics.",
  },
  {
    icon: Users,
    title: "Professional Tour Leadership",
    description:
      "Your journey is led by an experienced English-speaking driver, or by a driver accompanied by a fully licensed national guide. For groups of seven or more, a licensed guide is typically included. Couples and smaller groups can also request a private guide when desired.",
  },
  {
    icon: BedDouble,
    title: "Carefully Selected Accommodations",
    description:
      "Your accommodations are included unless you request otherwise. We carefully select hotels and riads based on your budget, availability, quality, location, and guest reviews. Whenever possible, we choose accommodations that are clean, authentic, locally owned, and well reviewed, giving you the opportunity to experience Moroccan hospitality while enjoying a comfortable stay.",
  },
  {
    icon: UtensilsCrossed,
    title: "Meals",
    description:
      "Daily breakfast is included throughout your tour, along with selected dinners. Dinners are usually included in southern and remote regions where dining options can be more limited. In major cities, and for lunches, your tour leader will recommend and stop at trusted, well-reviewed local restaurants where you can enjoy Morocco's cuisine at your own pace. Whenever a restaurant offers a particularly special cuisine or experience, we'll make sure to include it. Variety and authenticity matter.",
    note: "We can accommodate vegetarian and gluten-free diets. Vegan options may be more limited outside major cities.",
  },
];

export const PAY_ICON = CreditCard;
export const EXCL_ICON = XCircle;

export const INTEREST_OPTIONS = [
  "Sahara Desert Experience",
  "Atlas Mountains & Amazigh Villages",
  "Imperial Cities & Culture",
  "Cooking & Culinary Experiences",
  "History & Heritage",
  "Luxury & Boutique Travel",
  "Family Adventure",
  "Honeymoon & Romance",
  "Photography",
  "Wellness & Hammam",
];
