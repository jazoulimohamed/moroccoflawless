// Client-sourced Tour 8: 14-Day Private Morocco Grand Tour from Casablanca.
// Structured record consumed by the shared tour-page template.
// No fixed price is supplied — use personalized quote wording.
import { IMAGES } from "./images";
import type { Tour } from "./data";

export const TOUR_8: Tour = {
  id: "8",
  slug: "14-day-private-morocco-grand-tour-from-casablanca",
  title: "14-Day Private Morocco Grand Tour from Casablanca",
  category: "grand-tours",
  departureCity: "Casablanca",
  durationDays: 14,
  durationNights: 13,
  maxGroupSize: 12,
  heroImage: IMAGES.palmOasisSunset,
  gallery: [IMAGES.palmOasisSunset, IMAGES.chefchaouen, IMAGES.desert, IMAGES.riad],
  overview:
    "Experience the best of Morocco on a 14-day private tour from Casablanca to Marrakech, combining Imperial Cities, the Sahara Desert, the High Atlas Mountains, Berber villages, and the Atlantic Coast. Explore Rabat, Chefchaouen, Fes, Essaouira, and Marrakech, travel through the Middle Atlas and Dades Valley, enjoy a 4x4 desert adventure and sunset camel ride, and spend time in the peaceful mountain village of Imlil. Although the route is summarized as Casablanca to Marrakech, the detailed itinerary finishes with a transfer to Casablanca Airport.",
  highlights: [
    "Explore Rabat, Morocco’s capital and Imperial City",
    "Discover the blue streets of Chefchaouen",
    "Visit the Roman ruins of Volubilis",
    "Explore Fes with a local guide",
    "Cross the Middle Atlas Mountains",
    "Experience the Sahara Desert by 4x4 and camel",
    "Meet local nomadic families near Merzouga",
    "Discover Todra Gorge and the Dades Valley",
    "Visit Aït Benhaddou, a UNESCO World Heritage Site",
    "Stay in the High Atlas village of Imlil",
    "Hike through Berber villages and enjoy a local family meal",
    "Explore the Atlantic city of Essaouira",
    "Discover Marrakech with a private local guide",
  ],
  itinerary: [
    {
      day: 1,
      title: "Arrival in Casablanca → Rabat",
      description:
        "Welcome to Morocco. Upon arrival at Casablanca Airport, your English-speaking driver-guide will meet you and begin your private journey toward Rabat, Morocco’s capital. Depending on your arrival time, enjoy a relaxed introduction to Rabat before checking into your hotel and enjoying the evening at leisure.",
      accommodation: "Rabat",
    },
    {
      day: 2,
      title: "Rabat → Chefchaouen",
      description:
        "After breakfast, explore Rabat with a local guide. Visit the Hassan Tower, Mohammed V Mausoleum, and Kasbah of the Oudayas, overlooking the Bouregreg River. Continue north through scenic countryside toward Chefchaouen, nestled in the Rif Mountains. Upon arrival, enjoy free time to relax or walk up in the evening to the Spanish Mosque up the hill to enjoy the sunset over the Rif Mountains.",
      mealPlan: "Breakfast",
      accommodation: "Chefchaouen",
    },
    {
      day: 3,
      title: "Chefchaouen → Volubilis → Fes",
      description:
        "Start the morning with a guided walking tour of Chefchaouen. Explore its blue-washed streets, Plaza Outa el-Hammam, local artisan shops, and historic Kasbah while learning about the city’s unique heritage. In the afternoon, continue south to Volubilis, where you’ll discover ancient Roman ruins, impressive mosaics, and historic remains before continuing to Fes.",
      mealPlan: "Breakfast",
      accommodation: "Fes",
    },
    {
      day: 4,
      title: "Fes Guided City Tour",
      description:
        "Spend the day exploring Fes with an official local guide. Discover the UNESCO-listed Fes el-Bali Medina, traditional souks, artisan workshops, Bou Inania Madrasa, Nejjarine Fountain, Al Quaraouiyine, and the famous Chouara Tanneries. Learn about the city’s history and traditional craftsmanship before enjoying free time in the afternoon.",
      mealPlan: "Breakfast",
      accommodation: "Fes",
    },
    {
      day: 5,
      title: "Fes → Middle Atlas → Merzouga Sahara",
      description:
        "Leave Fes early and travel through the Middle Atlas Mountains toward the Sahara. Pass through Ifrane, cedar forests, Berber villages, and the scenic Ziz Valley, with stops along the way for photographs and refreshments. Continue toward Erfoud and Merzouga, arriving in the desert region in the late afternoon.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Merzouga",
    },
    {
      day: 6,
      title: "Merzouga Desert Discovery & Camel Ride",
      description:
        "Explore the Merzouga region by 4x4, visiting desert landscapes and nomadic families to learn about traditional life in the Sahara. Continue to Khamlia, known for its Gnawa music and cultural heritage. In the afternoon, enjoy a memorable camel ride across the Erg Chebbi dunes at sunset, arriving at your luxury desert camp. Enjoy dinner, traditional Berber music, and the peaceful atmosphere of the Sahara beneath the stars.",
      mealPlan: "Breakfast, Lunch & Dinner",
      accommodation: "Luxury Desert Camp",
    },
    {
      day: 7,
      title: "Merzouga → Todra Gorge → Dades Valley",
      description:
        "After breakfast, leave the Sahara and travel west through changing desert and mountain landscapes. Visit the spectacular Todra Gorge, where towering canyon walls surround the river. Continue through the Road of a Thousand Kasbahs toward the scenic Dades Valley.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Dades Valley",
    },
    {
      day: 8,
      title: "Dades Valley → Ouarzazate → Aït Benhaddou → Imlil",
      description:
        "Continue toward the High Atlas Mountains, passing through Ouarzazate, often known as the “Hollywood of Africa.” Visit the UNESCO-listed Aït Benhaddou, one of Morocco’s most famous fortified villages. Continue across the High Atlas Mountains before arriving in the peaceful Berber village of Imlil, located at the foot of Mount Toubkal.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Imlil",
    },
    {
      day: 9,
      title: "Imlil → Marrakech → Majorelle Garden",
      description:
        "After breakfast, enjoy a guided 3-hour hike through Imlil and the surrounding Berber villages. Discover traditional mountain life and enjoy a homemade meal in a local traditional house while taking in panoramic views of the High Atlas. After lunch, leave Imlil and travel about 1.5 hours toward Marrakech. Upon arrival, visit the famous Majorelle Garden, known for its exotic plants, beautiful gardens, and distinctive architecture. Check in to your riad and enjoy the evening at leisure.",
      mealPlan: "Breakfast & Lunch",
      accommodation: "Marrakech",
    },
    {
      day: 10,
      title: "Marrakech Guided City Tour",
      description:
        "Discover Marrakech, the famous Red City, with an official local guide. Visit the Bahia Palace, Koutoubia Mosque, and Jemaa el-Fna Square, then explore the colorful souks and historic streets of the Medina. Learn about Marrakech’s history, architecture, and vibrant local culture. Enjoy the afternoon and evening at leisure.",
      mealPlan: "Breakfast",
      accommodation: "Marrakech",
    },
    {
      day: 11,
      title: "Marrakech → Essaouira",
      description:
        "After breakfast, leave Marrakech and travel west toward the Atlantic coast. Enjoy a scenic drive through the countryside and argan tree region before arriving in Essaouira, known for its relaxed atmosphere, historic Medina, fishing port, and coastal scenery. After checking in, enjoy free time to explore the city at your own pace.",
      mealPlan: "Breakfast",
      accommodation: "Essaouira",
    },
    {
      day: 12,
      title: "Full Day in Essaouira",
      description:
        "Enjoy a full day discovering Essaouira at a relaxed pace. Your guide will take you to explore the historic Medina, Skala ramparts, fishing port, artisan workshops, and local markets. You can also relax on the beach, enjoy fresh seafood, or explore the city’s cafés and artistic atmosphere.",
      mealPlan: "Breakfast",
      accommodation: "Essaouira",
    },
    {
      day: 13,
      title: "Essaouira → Casablanca",
      description:
        "After breakfast, leave Essaouira and travel north along Morocco’s Atlantic coast toward Casablanca. Enjoy the changing coastal landscapes and countryside along the way, with time for a comfortable stop during the journey. Arrive in Casablanca and check into your hotel, with the evening free to relax.",
      mealPlan: "Breakfast",
      accommodation: "Casablanca",
    },
    {
      day: 14,
      title: "Departure from Casablanca",
      description:
        "After breakfast, enjoy some final free time depending on your flight schedule before your private transfer to Mohammed V International Airport. Your driver will assist with the transfer and ensure you arrive comfortably for your departure flight. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
      mealPlan: "Breakfast",
    },
  ],
  included: [
    "13 nights in carefully selected hotels, boutique riads, and a luxury Sahara desert camp",
    "Professional English-speaking driver-guide throughout the tour",
    "Licensed local guides in major cities and historical sites",
    "Local mountain guide for the Imlil mountain experience",
    "Daily breakfast",
    "2 lunches: Sahara Desert and Imlil Village",
    "4 dinners: Sahara Desert, Dades Valley, and Imlil",
    "Private modern air-conditioned vehicle",
    "Private airport transfers",
    "4x4 vehicle for Sahara desert exploration",
    "Fuel, tolls, and parking fees",
    "Guided walking tour of Rabat",
    "Guided walking tour of Chefchaouen",
    "Guided visit to Volubilis",
    "Guided Fes city tour",
    "4x4 Sahara desert adventure",
    "Sunset camel ride in the Erg Chebbi dunes",
    "Aït Benhaddou visit",
    "Guided Imlil village hike",
    "Traditional meal with a local family",
    "Guided Marrakech city tour",
    "Guided Essaouira city tour",
    "Entrance fees for included sites",
    "24/7 assistance throughout the journey",
    "Flexible stops and photo opportunities",
    "Assistance with luggage and hotel check-ins",
    "Support with onward travel arrangements",
  ],
  excluded: [
    "Meals not listed and all drinks",
    "Personal expenses",
    "Optional activities",
    "Tips for driver, local guides, hotel, and restaurant staff",
  ],
  inclusionCategories: [
    {
      label: "Accommodation",
      items: [
        "13 nights in carefully selected hotels, boutique riads, and a luxury Sahara desert camp",
      ],
    },
    {
      label: "Guide",
      items: [
        "Professional English-speaking driver-guide throughout the tour",
        "Licensed local guides in major cities and historical sites",
        "Local mountain guide for the Imlil mountain experience",
      ],
    },
    {
      label: "Meals",
      items: [
        "Daily breakfast",
        "2 lunches: Sahara Desert and Imlil Village",
        "4 dinners: Sahara Desert, Dades Valley, and Imlil",
      ],
    },
    {
      label: "Transport",
      items: [
        "Private modern air-conditioned vehicle",
        "Private airport transfers",
        "4x4 vehicle for Sahara desert exploration",
        "Fuel, tolls, and parking fees",
      ],
    },
    {
      label: "Activities Included",
      items: [
        "Guided walking tour of Rabat",
        "Guided walking tour of Chefchaouen",
        "Guided visit to Volubilis",
        "Guided Fes city tour",
        "4x4 Sahara desert adventure",
        "Sunset camel ride in the Erg Chebbi dunes",
        "Aït Benhaddou visit",
        "Guided Imlil village hike",
        "Traditional meal with a local family",
        "Guided Marrakech city tour",
        "Guided Essaouira city tour",
        "Entrance fees for included sites",
      ],
    },
    {
      label: "Additional Services",
      items: [
        "24/7 assistance throughout the journey",
        "Flexible stops and photo opportunities",
        "Assistance with luggage and hotel check-ins",
        "Support with onward travel arrangements",
      ],
    },
  ],
  customizationNote:
    "Although this tour summarizes the route as Casablanca to Marrakech, the detailed itinerary finishes with a transfer to Casablanca Airport on Day 14. The Majorelle Garden is scheduled on Day 9 but is not listed explicitly under Activities Included; please confirm whether its admission is included. A professional English-speaking driver-guide accompanies you throughout, with licensed local guides in major cities and historical sites, plus a local mountain guide for the Imlil experience.",
  faqs: [
    {
      question: "Does this tour end in Marrakech or Casablanca?",
      answer:
        "Although the route is summarized as Casablanca to Marrakech, the detailed itinerary finishes on Day 14 with a transfer to Casablanca Airport for your departure flight.",
    },
  ],
};
