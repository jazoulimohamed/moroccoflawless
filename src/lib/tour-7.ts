// Client-sourced Tour 7: 13-Day Private Jewish Heritage Tour of Morocco.
// Structured record consumed by the shared tour-page template.
// No fixed price is supplied — use personalized quote wording.
import { IMAGES } from "./images";
import type { Tour } from "./data";

export const TOUR_7: Tour = {
  id: "7",
  slug: "13-day-private-jewish-heritage-tour-of-morocco",
  title: "13-Day Private Jewish Heritage Tour of Morocco",
  category: "grand-tours",
  departureCity: "Casablanca",
  durationDays: 13,
  durationNights: 12,
  maxGroupSize: 12,
  heroImage: IMAGES.familyAtlasMountains,
  gallery: [IMAGES.familyAtlasMountains, IMAGES.chefchaouen, IMAGES.travelerDuneSun, IMAGES.riad],
  overview:
    "Discover Morocco through its rich Jewish heritage on a private 13-day journey from Casablanca to the Sahara Desert, Marrakech, Essaouira, and back to Casablanca. Explore historic Jewish quarters, synagogues, cemeteries, museums, and sites connected to Morocco’s Jewish communities, while also experiencing the country’s Imperial Cities, ancient Roman ruins, Atlas Mountains, Sahara Desert, and Atlantic coast. From the Jewish heritage of Casablanca, Fes, Marrakech, and Essaouira to a night beneath the stars in the Sahara, this journey offers a meaningful combination of history, culture, heritage, and authentic Moroccan experiences. The detailed itinerary finishes with a transfer to Casablanca Airport on Day 13.",
  highlights: [
    "Explore Morocco’s Jewish heritage with a private journey and local expertise",
    "Visit the Museum of Moroccan Judaism and Temple Beth-El in Casablanca",
    "Discover the historic Jewish Mellah and cemetery of Fes",
    "Visit Volubilis and the Imperial City of Meknes",
    "Experience the Sahara with a sunset camel ride and luxury desert camp",
    "Explore Khamlia, Gnawa culture, Todra Gorge, and the Valley of a Thousand Kasbahs",
    "Discover Marrakech’s Jewish heritage and historic El Badi Palace",
    "Explore Essaouira’s historic Mellah and Bayt Dakira Jewish heritage center",
  ],
  itinerary: [
    {
      day: 1,
      title: "Arrival in Casablanca",
      description:
        "Welcome to Morocco. Your private driver will meet you at Casablanca Airport and transfer you to your hotel. Depending on your arrival time, you may have the opportunity to begin discovering Casablanca’s Jewish heritage or simply relax after your journey.",
      mealPlan: "Breakfast",
      accommodation: "Casablanca",
    },
    {
      day: 2,
      title: "Casablanca Jewish Heritage → Chefchaouen",
      description:
        "Begin with a visit to the impressive Hassan II Mosque, followed by an exploration of Casablanca’s Jewish heritage. Visit the Museum of Moroccan Judaism, with its collection of historical objects, manuscripts, jewelry, and artifacts, followed by Temple Beth-El, one of Casablanca’s most beautiful historic synagogues. In the afternoon, travel north through the Rif Mountains to Chefchaouen, Morocco’s famous Blue City.",
      mealPlan: "Breakfast",
      accommodation: "Chefchaouen",
    },
    {
      day: 3,
      title: "Chefchaouen → Ouazzane → Volubilis → Moulay Idriss → Fes",
      description:
        "Enjoy the morning exploring Chefchaouen’s blue Medina at your own pace. Continue toward Ouazzane, an important Jewish pilgrimage destination associated with Rabbi Amram Ben Diwan. Continue to Volubilis, Morocco’s best-preserved Roman archaeological site, before driving to Fes and settling into your riad.",
      mealPlan: "Breakfast",
      accommodation: "Fes",
    },
    {
      day: 4,
      title: "Fes Jewish Heritage & Medina",
      description:
        "Explore Fes with a private local guide, beginning with the historic Medina and its remarkable architecture, souks, artisan workshops, and traditional craftsmanship. A major focus of the day is Fes’s Jewish heritage. Visit the historic Mellah, the Jewish cemetery, and important sites connected to the city’s Jewish community. Continue through the Medina to discover the famous tanneries and mosaic workshops before enjoying free time in the afternoon.",
      mealPlan: "Breakfast",
      accommodation: "Fes",
    },
    {
      day: 5,
      title: "Fes → Ifrane → Cedar Forest → Erfoud → Merzouga",
      description:
        "Leave Fes and cross the Middle Atlas Mountains. Stop in Ifrane, continue through the cedar forest near Azrou, and see the famous Barbary macaques. Continue through Midelt and the changing landscapes of the Ziz Valley toward Erfoud. As you approach Merzouga, the landscape transforms into the Sahara. Enjoy a sunset camel ride across the Erg Chebbi dunes, arriving at your luxury desert camp for dinner and traditional music beneath the stars.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Luxury Desert Camp, Merzouga",
    },
    {
      day: 6,
      title: "Merzouga → Todra Gorge → Dades Valley",
      description:
        "After breakfast, continue your desert journey with a visit to Khamlia, famous for its Gnawa music, and meet local people while learning about the cultural traditions of the Sahara. Continue toward Rissani and then Todra Gorge, where you can enjoy a short walk among the spectacular canyon walls. Explore the Jewish quarter in Tinghir and then continue through the Valley of a Thousand Kasbahs to the Dades Valley.",
      mealPlan: "Breakfast & Dinner",
      accommodation: "Dades Valley",
    },
    {
      day: 7,
      title: "Dades Valley → Ouarzazate → Aït Benhaddou → Marrakech",
      description:
        "Travel through the Valley of Roses toward Ouarzazate, known as the gateway to the Sahara and Morocco’s film capital. Continue to Aït Benhaddou, a UNESCO World Heritage Site and one of Morocco’s most famous fortified villages. Cross the High Atlas Mountains via the Tizi n’Tichka Pass before arriving in Marrakech.",
      mealPlan: "Breakfast",
      accommodation: "Marrakech",
    },
    {
      day: 8,
      title: "Marrakech Jewish Heritage & Medina",
      description:
        "Discover Marrakech with a private local guide. Explore the historic Medina, souks, Bahia Palace, and the Mellah, the historic Jewish quarter of Marrakech. Visit El Badi Palace, which has strong connections to the city’s historic Jewish community, before continuing through the old city and its traditional neighborhoods. Enjoy a free evening to experience Marrakech’s restaurants and atmosphere.",
      mealPlan: "Breakfast",
      accommodation: "Marrakech",
    },
    {
      day: 9,
      title: "Marrakech | Leisure & Experiences",
      description:
        "Enjoy a relaxed day in Marrakech with no long transfers. Choose how you would like to spend your day: explore the souks, visit the Majorelle Garden, enjoy a traditional Moroccan hammam and spa, take a cooking class, shop for local crafts, or simply relax at your riad. Your private team can arrange additional experiences according to your interests.",
      mealPlan: "Breakfast",
      accommodation: "Marrakech",
    },
    {
      day: 10,
      title: "Marrakech → Essaouira",
      description:
        "Leave Marrakech and travel toward the Atlantic coast. Along the way, visit a local women’s cooperative specializing in traditional argan oil production before continuing to Essaouira. Arrive in the afternoon and enjoy free time to explore the relaxed coastal atmosphere.",
      mealPlan: "Breakfast",
      accommodation: "Essaouira",
    },
    {
      day: 11,
      title: "Essaouira Jewish Heritage Experience",
      description:
        "Meet your local guide to explore Essaouira’s historic Medina, harbor, Skala ramparts, and artisan workshops. Continue to the historic Mellah, one of Morocco’s best-preserved Jewish quarters, and visit Bayt Dakira, a Jewish heritage and cultural center featuring a synagogue, museum, and research space. Enjoy time to walk along Essaouira Beach, explore the cafés, or discover the city’s renowned seafood restaurants.",
      mealPlan: "Breakfast",
      accommodation: "Essaouira",
    },
    {
      day: 12,
      title: "Essaouira → El Jadida → Azemmour → Casablanca",
      description:
        "Travel back toward Casablanca along Morocco’s Atlantic coast. Stop in El Jadida to explore its historic Portuguese heritage, fortress walls, and famous cistern. Continue to Azemmour, a charming historic town with a beautifully preserved old Medina and strong artistic character. Continue to Casablanca for your final evening in Morocco.",
      mealPlan: "Breakfast",
      accommodation: "Casablanca",
    },
    {
      day: 13,
      title: "Departure from Casablanca",
      description:
        "Enjoy breakfast and, depending on your flight time, some final free time in Casablanca. Your private driver will transfer you to Casablanca Mohammed V International Airport for your departure. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
      mealPlan: "Breakfast",
    },
  ],
  included: [
    "12 nights in carefully selected riads, boutique hotels, and luxury desert camp",
    "Professional English-speaking driver throughout the journey",
    "Licensed local guides in selected heritage sites",
    "Daily breakfast",
    "2 dinners in the Sahara and Dades Valley",
    "Private modern air-conditioned vehicle",
    "Private airport transfers",
    "Fuel, tolls, and parking fees",
    "Casablanca Jewish heritage visits",
    "Museum of Moroccan Judaism",
    "Temple Beth-El",
    "Chefchaouen exploration with Jewish history",
    "Ouazzane Jewish heritage visit and Rabbi Amram Ben Diwan",
    "Volubilis archaeological site",
    "Fes Jewish Mellah and cemetery",
    "Guided Fes Medina tour",
    "Sunset camel ride in the Sahara",
    "Khamlia and Gnawa music experience",
    "Todra Gorge walk",
    "Aït Benhaddou Kasbah visit",
    "Guided Marrakech tour",
    "Marrakech Jewish Mellah and Bahia Palace",
    "Essaouira Jewish Mellah",
    "Bayt Dakira",
    "El Jadida and Azemmour visit",
    "24/7 local assistance",
    "Assistance with luggage and hotel check-in",
    "All applicable local taxes and service charges",
    "Restaurant recommendations and reservations",
    "Booking assistance with optional experiences and activities",
    "Flexible stops and photo opportunities",
  ],
  excluded: [
    "Meals not listed and all drinks",
    "Personal expenses",
    "Optional activities",
    "Tips for the driver, guides, and hotel staff",
  ],
  inclusionCategories: [
    {
      label: "Accommodation",
      items: ["12 nights in carefully selected riads, boutique hotels, and luxury desert camp"],
    },
    {
      label: "Guide",
      items: [
        "Professional English-speaking driver throughout the journey",
        "Licensed local guides in selected heritage sites",
      ],
    },
    {
      label: "Meals",
      items: ["Daily breakfast", "2 dinners in the Sahara and Dades Valley"],
    },
    {
      label: "Transport",
      items: [
        "Private modern air-conditioned vehicle",
        "Private airport transfers",
        "Fuel, tolls, and parking fees",
      ],
    },
    {
      label: "Activities Included",
      items: [
        "Casablanca Jewish heritage visits",
        "Museum of Moroccan Judaism",
        "Temple Beth-El",
        "Chefchaouen exploration with Jewish history",
        "Ouazzane Jewish heritage visit and Rabbi Amram Ben Diwan",
        "Volubilis archaeological site",
        "Fes Jewish Mellah and cemetery",
        "Guided Fes Medina tour",
        "Sunset camel ride in the Sahara",
        "Khamlia and Gnawa music experience",
        "Todra Gorge walk",
        "Aït Benhaddou Kasbah visit",
        "Guided Marrakech tour",
        "Marrakech Jewish Mellah and Bahia Palace",
        "Essaouira Jewish Mellah",
        "Bayt Dakira",
        "El Jadida and Azemmour visit",
      ],
    },
    {
      label: "Additional Services",
      items: [
        "24/7 local assistance",
        "Assistance with luggage and hotel check-in",
        "All applicable local taxes and service charges",
        "Restaurant recommendations and reservations",
        "Booking assistance with optional experiences and activities",
        "Flexible stops and photo opportunities",
      ],
    },
  ],
  customizationNote:
    "This tour ends with a transfer to Casablanca Airport on Day 13. Meknes appears in the highlights but is not scheduled in the daily route; Moulay Idriss appears in the Day 3 heading but not its narrative. These named stops are retained without invented activities and need owner confirmation. A professional English-speaking driver accompanies you throughout; licensed local guides are provided in selected heritage sites.",
  faqs: [
    {
      question: "Does this tour focus on Jewish heritage throughout Morocco?",
      answer:
        "Yes. This private 13-day journey explores Jewish heritage sites in Casablanca, Fes, Marrakech, and Essaouira, alongside Imperial Cities, the Sahara Desert, and the Atlantic coast, with licensed local guides in selected heritage sites.",
    },
  ],
};
