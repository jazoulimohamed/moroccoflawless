// Client-sourced Tour 9: 16-Day Grand Morocco Private Tour from Casablanca.
// Structured record consumed by the shared tour-page template.
// No fixed price is supplied — use personalized quote wording.
import { IMAGES } from "./images";
import type { Tour } from "./data";

export const TOUR_9: Tour = {
  id: "9",
  slug: "16-day-grand-morocco-private-tour-from-casablanca",
  title: "16-Day Grand Morocco Private Tour from Casablanca",
  category: "grand-tours",
  departureCity: "Casablanca",
  durationDays: 16,
  durationNights: 15,
  maxGroupSize: 12,
  heroImage: IMAGES.riadTerraceView,
  gallery: [IMAGES.riadTerraceView, IMAGES.desert, IMAGES.chefchaouen, IMAGES.riad],
  overview:
    "Discover Morocco from the Atlantic coast to the Sahara Desert and the High Atlas Mountains on this complete private 16-day journey. Explore historic Imperial Cities, remote desert landscapes, traditional Berber villages, ancient kasbahs, and the relaxed coastal city of Essaouira. With private transportation, local guides, carefully selected accommodations, and flexible experiences, this tour offers a complete introduction to Morocco while allowing time to enjoy each destination at a comfortable pace. The detailed itinerary finishes with a transfer to Casablanca Airport.",
  highlights: [
    "Visit Hassan II Mosque in Casablanca",
    "Explore Rabat and its historic Kasbah of the Udayas",
    "Discover the blue streets of Chefchaouen",
    "Visit the Roman ruins of Volubilis and Imperial Meknes",
    "Explore the medieval Medina of Fes",
    "Cross the Middle Atlas Mountains",
    "Camel trek through the Erg Chebbi dunes",
    "Experience Gnawa music in Khamlia",
    "Explore the remote Ouzina Desert by 4x4",
    "Visit the Draa Valley and historic Tamnougalt Ksar",
    "Walk through Todra Gorge and the Dades Valley",
    "Discover Ouarzazate and Aït Benhaddou",
    "Cross the High Atlas via Tizi n’Tichka Pass",
    "Explore Marrakech with a local guide",
    "Enjoy two days on the Atlantic coast in Essaouira",
  ],
  itinerary: [
    {
      day: 1,
      title: "Casablanca → Rabat",
      description:
        "Meet your private driver-guide at Casablanca Airport and begin your Moroccan adventure. Visit the impressive Hassan II Mosque, one of the country’s most iconic landmarks, before continuing to Rabat. After checking in, enjoy free time to explore the Kasbah of the Udayas, Hassan Tower, Mohammed V Mausoleum, and the historic Medina.",
      mealPlan: "Breakfast",
      accommodation: "Rabat",
    },
    {
      day: 2,
      title: "Rabat → Chefchaouen",
      description:
        "After breakfast, continue north through the Rif Mountains toward Chefchaouen, Morocco’s famous blue city. Spend the afternoon exploring its beautiful Medina, blue-painted streets, Plaza Outa el-Hammam, local craft shops, and panoramic viewpoints.",
      mealPlan: "Breakfast",
      accommodation: "Chefchaouen",
    },
    {
      day: 3,
      title: "Explore Chefchaouen",
      description:
        "Enjoy a relaxed day discovering more of Chefchaouen at your own pace. Visit the historic Kasbah and its museum, explore the old city gates and artisan workshops, or walk up toward the Spanish Mosque for panoramic views over the city. The rest of the day is free to enjoy the peaceful atmosphere of this mountain town.",
      mealPlan: "Breakfast",
      accommodation: "Chefchaouen",
    },
    {
      day: 4,
      title: "Chefchaouen → Volubilis → Meknes → Fes",
      description:
        "Leave Chefchaouen and travel to Volubilis, where you’ll explore the impressive Roman ruins, ancient streets, columns, and mosaics. Continue to Meknes, one of Morocco’s Imperial Cities, to see Bab Mansour and other historic monuments before continuing to Fes.",
      mealPlan: "Breakfast",
      accommodation: "Fes",
    },
    {
      day: 5,
      title: "Fes Guided City Tour",
      description:
        "Explore the historic Medina of Fes with an official local guide. Visit the Bou Inania Madrasa, Al Quaraouiyine, Nejjarine Square, traditional artisan quarters, and the famous tanneries. Enjoy a free afternoon for shopping, photography, or relaxing at your riad.",
      mealPlan: "Breakfast",
      accommodation: "Fes",
    },
    {
      day: 6,
      title: "Fes → Ifrane → Cedar Forest → Ziz Valley → Merzouga",
      description:
        "Leave Fes early and travel through the Middle Atlas Mountains. Stop in Ifrane before continuing through the cedar forest near Azrou, where you may see Barbary macaques. Continue through Midelt and the spectacular Ziz Valley before reaching Erfoud and then Merzouga. In the afternoon, ride camels across the Erg Chebbi dunes and watch the sunset before reaching your desert camp.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Desert Camp near Merzouga",
    },
    {
      day: 7,
      title: "Merzouga → Khamlia → Ouzina",
      description:
        "Wake early for the Sahara sunrise before beginning a 4x4 desert excursion. Visit Khamlia, known for its Gnawa musicians, and enjoy a traditional performance. Continue through remote desert tracks toward Ouzina, where you’ll experience a quieter side of the Sahara away from the main tourist routes. Enjoy sunset over the dunes before dinner and traditional Berber music.",
      mealPlan: "Breakfast, Lunch & Dinner",
      accommodation: "Desert Camp near Ouzina",
    },
    {
      day: 8,
      title: "Ouzina → Maharch Pass → Draa Valley",
      description:
        "Start with sunrise over the Ouzina dunes before continuing by 4x4 through remote desert landscapes and traditional villages. Cross the Maharch Pass and enter the spectacular Draa Valley, famous for its palm oasis and Route of a Thousand Kasbahs. Explore the historic Tamnougalt Ksar before settling into your accommodation.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Draa Valley",
    },
    {
      day: 9,
      title: "Draa Valley → Todra Gorge → Dades Valley",
      description:
        "Continue through the Draa Valley toward Tinghir and the impressive Todra Gorge. Take a walk between the towering canyon walls and enjoy the surrounding mountain scenery before continuing through the Dades Valley, known for its dramatic rock formations and traditional villages.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Dades Valley",
    },
    {
      day: 10,
      title: "Dades Valley → Ouarzazate → Aït Benhaddou → Ouarzazate",
      description:
        "Travel through the scenic landscapes of southern Morocco toward Ouarzazate. Visit the historic Taourirt Kasbah and, if interested, the famous film studios. Continue to Aït Benhaddou, a UNESCO World Heritage Site and one of Morocco’s best-known fortified villages, before returning to Ouarzazate.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Ouarzazate",
    },
    {
      day: 11,
      title: "Ouarzazate → Telouet → High Atlas → Marrakech",
      description:
        "Leave Ouarzazate and cross the High Atlas Mountains toward Marrakech. Visit the historic Telouet Kasbah, then continue over the spectacular Tizi n’Tichka Pass at more than 2,200 meters. Arrive in Marrakech in the afternoon and enjoy the rest of the day at leisure.",
      mealPlan: "Breakfast",
      accommodation: "Marrakech",
    },
    {
      day: 12,
      title: "Marrakech Guided City Tour",
      description:
        "Discover the highlights of Marrakech with a local guide. Explore Jemaa el-Fna, Koutoubia Mosque, Bahia Palace, Saadian Tombs, and Ben Youssef Madrasa. Enjoy the afternoon free for shopping or optional visits such as the Majorelle Garden, El Badi Palace, or the Yves Saint Laurent Museum.",
      mealPlan: "Breakfast",
      accommodation: "Marrakech",
    },
    {
      day: 13,
      title: "Marrakech → Essaouira",
      description:
        "Leave Marrakech and travel toward Essaouira, the charming Atlantic coastal city known for its historic Medina and relaxed atmosphere. Stop at an argan oil cooperative along the way before continuing to Essaouira. Explore the old port, fortified walls, Medina, and Moulay Hassan Square.",
      mealPlan: "Breakfast",
      accommodation: "Essaouira",
    },
    {
      day: 14,
      title: "Explore Essaouira",
      description:
        "Enjoy a free day in Essaouira. Walk through the Medina, visit the fishing port, relax on the beach, or enjoy optional activities such as surfing, kitesurfing, horse riding, or a camel ride along the coast. Take time to enjoy the city’s artistic atmosphere and famous Gnawa music.",
      mealPlan: "Breakfast",
      accommodation: "Essaouira",
    },
    {
      day: 15,
      title: "Essaouira → Casablanca",
      description:
        "After breakfast, leave Essaouira and travel north along Morocco’s Atlantic coast toward Casablanca. Enjoy the changing coastal landscapes and countryside along the way, with time for a comfortable stop during the journey. Arrive in Casablanca in the evening and check in to your hotel. Depending on your arrival time, enjoy the rest of the day at leisure or take the opportunity to explore the city.",
      mealPlan: "Breakfast",
      accommodation: "Casablanca",
    },
    {
      day: 16,
      title: "Casablanca Departure Day",
      description:
        "Enjoy breakfast and some final free time in Casablanca before your private transfer to Casablanca Airport, according to your flight schedule. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
      mealPlan: "Breakfast",
    },
  ],
  included: [
    "15 nights in carefully selected riads, hotels, and desert accommodations",
    "Professional English-speaking private driver-guide throughout the tour",
    "Official local guides in Fes and Marrakech",
    "Local guides for selected cultural and heritage sites",
    "Daily breakfast",
    "5 dinners",
    "1 lunch",
    "Private modern air-conditioned vehicle throughout the tour",
    "Private 4x4 transportation for desert routes",
    "Airport transfers",
    "Fuel, tolls, and parking fees",
    "Hassan II Mosque visit",
    "Guided tour of Fes",
    "Volubilis visit",
    "Camel trek in the Sahara Desert",
    "4x4 desert excursion",
    "Gnawa music experience in Khamlia",
    "Visit to Tamnougalt Ksar",
    "Todra Gorge visit",
    "Taourirt Kasbah and Aït Benhaddou visits",
    "Guided Marrakech city tour",
    "Argan oil cooperative visit",
    "Essaouira Medina and coastal exploration",
    "24/7 local assistance throughout the tour",
    "Flexible stops along the journey",
    "Assistance with luggage and hotel check-ins",
  ],
  excluded: [
    "Not listed meals and all drinks",
    "Personal expenses",
    "Tips for driver and local guides",
  ],
  inclusionCategories: [
    {
      label: "Accommodation",
      items: ["15 nights in carefully selected riads, hotels, and desert accommodations"],
    },
    {
      label: "Guide",
      items: [
        "Professional English-speaking private driver-guide throughout the tour",
        "Official local guides in Fes and Marrakech",
        "Local guides for selected cultural and heritage sites",
      ],
    },
    {
      label: "Meals",
      items: ["Daily breakfast", "5 dinners", "1 lunch"],
    },
    {
      label: "Transport",
      items: [
        "Private modern air-conditioned vehicle throughout the tour",
        "Private 4x4 transportation for desert routes",
        "Airport transfers",
        "Fuel, tolls, and parking fees",
      ],
    },
    {
      label: "Activities Included",
      items: [
        "Hassan II Mosque visit",
        "Guided tour of Fes",
        "Volubilis visit",
        "Camel trek in the Sahara Desert",
        "4x4 desert excursion",
        "Gnawa music experience in Khamlia",
        "Visit to Tamnougalt Ksar",
        "Todra Gorge visit",
        "Taourirt Kasbah and Aït Benhaddou visits",
        "Guided Marrakech city tour",
        "Argan oil cooperative visit",
        "Essaouira Medina and coastal exploration",
      ],
    },
    {
      label: "Additional Services",
      items: [
        "24/7 local assistance throughout the tour",
        "Flexible stops along the journey",
        "Assistance with luggage and hotel check-ins",
      ],
    },
  ],
  customizationNote:
    "This tour ends with a transfer to Casablanca Airport on Day 16. Editorial corrections applied for owner review: the source material numbered the final day as “Day 15” a second time; it has been corrected to Day 16. The prior day ends at a Casablanca hotel, so the final paragraph’s reference to free time in Essaouira has been corrected to free time in Casablanca. A professional English-speaking driver-guide accompanies you throughout, with official local guides in Fes and Marrakech.",
  faqs: [
    {
      question: "Does this tour include the remote Ouzina Desert and Draa Valley?",
      answer:
        "Yes. This 16-day journey includes a 4x4 excursion through the remote Ouzina Desert, the Maharch Pass, the Draa Valley with its palm oasis, and the historic Tamnougalt Ksar, before continuing through Todra Gorge and the Dades Valley.",
    },
  ],
};
