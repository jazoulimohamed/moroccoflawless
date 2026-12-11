// Client-sourced tours (Batch 5: Tours 4–6).
// Structured records consumed by the shared tour-page template.
// No fixed price is supplied — use personalized quote wording.
// Specific tour exceptions override generic FAQ inclusions where they differ.
import { IMAGES } from "./images";
import type { Tour } from "./data";

export const CLIENT_TOURS_4_6: Tour[] = [
  {
    id: "4",
    slug: "11-days-private-luxury-moroccan-tour-from-casablanca",
    title: "11-Day Private Luxury Moroccan Tour from Casablanca",
    category: "luxury-tours",
    departureCity: "Casablanca",
    durationDays: 11,
    durationNights: 10,
    maxGroupSize: 12,
    heroImage: IMAGES.luxuryDesertCampTents,
    gallery: [
      IMAGES.luxuryDesertCampTents,
      IMAGES.riadTerraceView,
      IMAGES.casablanca,
      IMAGES.chefchaouen,
      IMAGES.desert,
    ],
    overview:
      "Experience Morocco at its most refined on this 11-day private luxury journey, combining the country’s most iconic destinations with exceptional accommodation, fine dining, private experiences, and personalized service. From the elegant capital of Rabat and the blue streets of Chefchaouen to the ancient Medina of Fes and the golden dunes of the Sahara, every stage of the journey is carefully designed for comfort and authenticity. Stay in hand-picked luxury riads, boutique hotels, and an exclusive desert camp, dine at some of Morocco’s finest restaurants, and enjoy private experiences ranging from a Sahara Jeep adventure and traditional hammam to a cooking class, hot-air balloon flight, and afternoon tea at La Mamounia. With a dedicated private chauffeur, expert Tour Leader and knowledgeable local guides, and 24/7 assistance, this is Morocco designed for travelers who appreciate exceptional service, beautiful surroundings, and unforgettable experiences.",
    highlights: [
      "Luxury accommodation in hand-picked riads, boutique hotels, kasbahs, and desert camp",
      "Private chauffeur and personalized service throughout the journey",
      "Discover Rabat, Chefchaouen, Fes, and Marrakech with expert local guides",
      "Explore the Roman ruins of Volubilis and the Imperial City of Meknes",
      "Experience the Sahara with a private 4x4 adventure, nomadic visit, and sunset camel ride",
      "Stay in the luxury Erg Chebbi desert camp under the stars",
      "Visit Aït Benhaddou and cross the spectacular High Atlas Mountains",
      "Enjoy exclusive Marrakech experiences including a hot-air balloon ride, cooking class, luxury hammam, and afternoon tea at La Mamounia",
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Morocco | Casablanca → Rabat",
        description:
          "Your luxury Moroccan journey begins with a personal welcome at Casablanca Airport. Meet your private Tour Leader and chauffeur and travel comfortably to Rabat, Morocco’s elegant capital. After settling into your luxury accommodation, based on your arrival time explore the historic Kasbah of the Oudayas, its blue-and-white streets, and beautiful Andalusian gardens. Enjoy sunset from the historic ramparts overlooking the Bouregreg River. In the evening, your travel specialist can recommend one of Rabat’s finest restaurants, from refined Moroccan cuisine to exceptional French and international dining.",
        mealPlan: "Breakfast",
        accommodation: "Luxury Riad or Boutique Hotel, Rabat",
      },
      {
        day: 2,
        title: "Rabat → Chefchaouen | The Blue Pearl",
        description:
          "Leave Rabat and travel through the scenic Rif Mountains toward Chefchaouen. Discover the famous blue-washed Medina, hidden courtyards, artisan boutiques, charming cafés, and panoramic viewpoints. Enjoy a relaxed afternoon to experience the town at your own pace. Your evening is free to enjoy Chefchaouen’s intimate dining scene, with restaurant recommendations selected according to your preferences.",
        mealPlan: "Breakfast",
        accommodation: "Luxury Riad, Chefchaouen",
      },
      {
        day: 3,
        title: "Chefchaouen → Volubilis → Moulay Idriss → Meknes → Fes",
        description:
          "Leave the Rif Mountains behind and travel south toward Morocco’s historic heartland. Explore Volubilis, a UNESCO World Heritage Site, with its remarkably preserved Roman mosaics, columns, and ancient ruins. Continue to the sacred town of Moulay Idriss before visiting Meknes, one of Morocco’s Imperial Cities. Explore the historic Imperial Quarter and Bab Mansour before continuing to Fes. Check into your luxury riad and enjoy a relaxing evening, with the option of a private hammam or fine dining experience.",
        mealPlan: "Breakfast",
        accommodation: "Luxury Riad, Fes",
      },
      {
        day: 4,
        title: "Fes | Private Cultural Experience",
        description:
          "After breakfast, meet your private local guide for a carefully curated tour of Fes el-Bali, one of the world’s largest medieval medinas. Explore historic madrasas, palaces, artisan quarters, traditional souks, the famous tanneries, and the surroundings of Al Quaraouiyine University. Your guide will introduce you to the city’s finest craftsmanship and recommend exceptional dining options for lunch and dinner. In the afternoon, choose to relax at your riad, enjoy a private hammam and massage, and get ready for the desert adventure the next day.",
        mealPlan: "Breakfast",
        accommodation: "Luxury Riad, Fes",
      },
      {
        day: 5,
        title: "Fes → Middle Atlas → Merzouga | Luxury Sahara Experience",
        description:
          "Begin your journey south toward the Sahara, crossing the beautiful Middle Atlas Mountains. Travel through Azrou and the cedar forests before stopping in Midelt for lunch. Continue through the spectacular Ziz Valley, with its palm groves, ancient ksars, and changing desert landscapes. As you approach Merzouga, stop to discover Morocco’s famous fossil craftsmanship before continuing to the Erg Chebbi dunes. Enjoy a sunset camel ride across the golden Sahara dunes, arriving at your luxury desert camp. Your evening includes an elegant desert dinner, live traditional music, a campfire, and unforgettable views of the star-filled sky.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Luxury Desert Camp, Erg Chebbi",
      },
      {
        day: 6,
        title: "Sahara Desert | Private Jeep & Nomadic Experience",
        description:
          "Wake to the sunrise over the Sahara before beginning an exclusive private 4x4 excursion through the Erg Chebbi dunes. Visit a local nomadic family, share traditional Moroccan tea, and learn about their lifestyle and the history of the region. Continue to Khamlia, famous for its Gnawa musicians, where you’ll enjoy a private cultural performance. The afternoon is yours to relax or choose an optional experience such as sandboarding or an ATV/quad excursion. Return for another beautiful desert sunset before enjoying dinner in a refined desert setting.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Luxury Desert Accommodation, Merzouga",
      },
      {
        day: 7,
        title: "Merzouga → Rissani → Todra Gorge → Skoura",
        description:
          "After breakfast, leave the Sahara and continue west through southern Morocco. Explore the authentic market of Rissani before continuing toward Tinghir and the dramatic Todra Gorge. Continue to the Dades Valley, and check into your accommodation. Enjoy a peaceful evening surrounded by mountains and traditional architecture.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Luxury Hotel, Dades Valley",
      },
      {
        day: 8,
        title: "Skoura → Aït Benhaddou → High Atlas → Marrakech",
        description:
          "Travel through the legendary Valley of a Thousand Kasbahs toward Ouarzazate. Visit the historic Aït Benhaddou, a UNESCO World Heritage Site and one of Morocco’s most famous fortified villages, known for its spectacular architecture and cinematic history. Continue through the High Atlas Mountains, crossing the Tizi n’Tichka Pass, with spectacular mountain and valley views before arriving in Marrakech. Check into your luxury riad and enjoy the evening at leisure, with recommendations for one of Marrakech’s finest dining experiences.",
        mealPlan: "Breakfast",
        accommodation: "Luxury Riad, Marrakech",
      },
      {
        day: 9,
        title: "Marrakech Guided City Tour",
        description:
          "Begin your day with a private guided exploration of the UNESCO-listed Medina of Marrakech. Discover the colorful souks, traditional artisan workshops, Mellah, and historic streets before visiting the Bahia Palace. Continue to the lively colorful markets in the heart of the old city and end your day by visiting the Majorelle Garden, including its Berber art collection and Yves Saint Laurent heritage. Enjoy the evening at leisure, with your specialist available to recommend the city’s finest restaurants and exclusive experiences.",
        mealPlan: "Breakfast",
        accommodation: "Luxury Riad, Marrakech",
      },
      {
        day: 10,
        title: "Marrakech Top Experiences",
        description:
          "Start the day with a spectacular hot-air balloon flight over Marrakech, enjoying panoramic views of the Atlas Mountains and surrounding countryside. Later, visit the Amal Non-Profit Organization for a private Moroccan cooking experience while supporting a meaningful local initiative. Afterward, unwind with a luxurious traditional Moroccan hammam and spa treatment. Finish the day with elegant afternoon tea at the legendary La Mamounia, one of Marrakech’s most iconic luxury hotels.",
        mealPlan: "Breakfast",
        accommodation: "Luxury Riad, Marrakech",
      },
      {
        day: 11,
        title: "Goodbye, Beautiful Morocco",
        description:
          "Enjoy a relaxed final morning in Marrakech. Depending on your flight schedule, there may be time for last-minute shopping, a final walk through the Medina, or a traditional Moroccan tea. Your private chauffeur will then transfer you to Marrakech Menara Airport or Casablanca Mohammed V International Airport according to your departure arrangements. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
        mealPlan: "Breakfast",
      },
    ],
    included: [
      "10 nights in carefully selected luxury 5-star riads, boutique hotels, luxury kasbahs, and desert camp",
      "Hand-picked accommodation focused on comfort, character, location, and exceptional service",
      "Private professional Tour Leader throughout the journey",
      "Expert local guides in Fes and Marrakech",
      "Daily breakfast",
      "3 dinners",
      "Private Moroccan cooking experience",
      "Luxury private air-conditioned Mercedes van at disposal",
      "Private airport transfers",
      "Private 4x4 Sahara excursion",
      "Professional English-speaking chauffeur service throughout the journey",
      "Fuel, tolls, parking, and standard vehicle expenses",
      "Hassan II Mosque visit",
      "Rabat and Kasbah of the Oudayas",
      "Guided Chefchaouen experience",
      "Volubilis archaeological site",
      "Moulay Idriss and Meknes",
      "Private Fes guided tour",
      "Sahara Jeep excursion",
      "Nomadic family visit",
      "Gnawa music experience",
      "Sunset camel ride in Erg Chebbi",
      "Todra Gorge walk",
      "Aït Benhaddou Kasbah visit",
      "Marrakech guided tour",
      "Majorelle Garden visit",
      "Private Moroccan cooking class",
      "Restaurant recommendations and reservations",
      "Assistance with luggage and hotel check-ins",
      "Flexible stops and photo opportunities",
      "24/7 assistance during the journey",
      "Personalized support before, during, and after your trip",
    ],
    excluded: [
      "Meals not listed and all drinks",
      "Personal expenses",
      "Optional activities not listed as included",
      "Tips for chauffeur, guides, and hotel staff",
    ],
    inclusionCategories: [
      {
        label: "Accommodation",
        items: [
          "10 nights in carefully selected luxury 5-star riads, boutique hotels, luxury kasbahs, and desert camp",
          "Hand-picked accommodation focused on comfort, character, location, and exceptional service",
        ],
      },
      {
        label: "Guide",
        items: [
          "Private professional Tour Leader throughout the journey",
          "Expert local guides in Fes and Marrakech",
        ],
      },
      {
        label: "Meals",
        items: ["Daily breakfast", "3 dinners", "Private Moroccan cooking experience"],
      },
      {
        label: "Transport",
        items: [
          "Luxury private air-conditioned Mercedes van at disposal",
          "Private airport transfers",
          "Private 4x4 Sahara excursion",
          "Professional English-speaking chauffeur service throughout the journey",
          "Fuel, tolls, parking, and standard vehicle expenses",
        ],
      },
      {
        label: "Activities Included",
        items: [
          "Hassan II Mosque visit",
          "Rabat and Kasbah of the Oudayas",
          "Guided Chefchaouen experience",
          "Volubilis archaeological site",
          "Moulay Idriss and Meknes",
          "Private Fes guided tour",
          "Sahara Jeep excursion",
          "Nomadic family visit",
          "Gnawa music experience",
          "Sunset camel ride in Erg Chebbi",
          "Todra Gorge walk",
          "Aït Benhaddou Kasbah visit",
          "Marrakech guided tour",
          "Majorelle Garden visit",
          "Private Moroccan cooking class",
        ],
      },
      {
        label: "Additional Services",
        items: [
          "Restaurant recommendations and reservations",
          "Assistance with luggage and hotel check-ins",
          "Flexible stops and photo opportunities",
          "24/7 assistance during the journey",
          "Personalized support before, during, and after your trip",
        ],
      },
    ],
    customizationNote:
      "This luxury tour departs from Casablanca and ends with a transfer to either Marrakech Menara Airport or Casablanca Mohammed V International Airport, by arrangement. Day 7 is headed “Merzouga → Rissani → Todra Gorge → Skoura,” but the overnight is specified in the Dades Valley and Day 8 starts from Skoura; the actual overnight/start point needs confirmation. The hot-air balloon flight, hammam/spa treatment, and afternoon tea at La Mamounia appear in the Day 10 itinerary and highlights but are not listed under Activities Included, so their price inclusion is not guaranteed. Hassan II Mosque is listed as included without a scheduled day slot in the itinerary. A private Tour Leader accompanies you throughout; expert local guides are provided in Fes and Marrakech.",
    faqs: [
      {
        question: "Which airport does this tour end at?",
        answer:
          "On Day 11 your private chauffeur transfers you to either Marrakech Menara Airport or Casablanca Mohammed V International Airport, according to your departure arrangements.",
      },
    ],
  },
  {
    id: "5",
    slug: "8-days-imperial-cities-of-morocco-tour-from-casablanca",
    title: "8-Day Imperial Cities of Morocco Tour from Casablanca",
    category: "grand-tours",
    departureCity: "Casablanca",
    durationDays: 8,
    durationNights: 7,
    maxGroupSize: 12,
    heroImage: IMAGES.groupMountainVillage,
    gallery: [
      IMAGES.groupMountainVillage,
      IMAGES.medersaBenYoussefCourtyard,
      IMAGES.marrakechSoukDonkeyStreet,
      IMAGES.agafayCamelCaravan,
      IMAGES.riad,
      IMAGES.casablanca,
    ],
    overview:
      "Discover Morocco’s legendary Imperial Cities on an 8-day private journey from Casablanca to Marrakech. Explore Rabat, Meknes, Fes, and Marrakech while experiencing Morocco’s rich history, architecture, culture, traditional souks, and local traditions. The journey also includes the ancient Roman ruins of Volubilis and a sunset camel ride in the Agafay Desert, combining Morocco’s imperial heritage with unforgettable landscapes. Although the route is summarized as Casablanca to Marrakech, the detailed itinerary finishes with a transfer to Casablanca Airport.",
    highlights: [
      "Visit the impressive Hassan II Mosque in Casablanca",
      "Explore Rabat, Morocco’s capital and Imperial City",
      "Discover historic Meknes and Bab Mansour",
      "Visit the Roman ruins of Volubilis",
      "Explore the UNESCO-listed Medina of Fes",
      "Discover Marrakech’s palaces, souks, and Jemaa el-Fna",
      "Visit the famous Majorelle Garden",
      "Enjoy a sunset camel ride in the Agafay Desert",
      "Experience a traditional Moroccan dinner and evening entertainment",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Casablanca & City Tour",
        description:
          "Welcome to Morocco. Upon arrival at Casablanca Airport, your private driver will meet you and transfer you to your hotel. Begin your journey with a visit to the impressive Hassan II Mosque, overlooking the Atlantic Ocean. Continue along the Corniche before discovering Mohammed V Square and the city center.",
        accommodation: "Hotel in Casablanca",
      },
      {
        day: 2,
        title: "Casablanca → Rabat → Meknes → Volubilis → Fes",
        description:
          "After breakfast, begin your journey toward Fes with several cultural stops. In Rabat, explore the Hassan Tower, Mohammed V Mausoleum, and Kasbah of the Udayas. Continue to Meknes, one of Morocco’s four Imperial Cities, to discover Bab Mansour, El Hedim Square, the old Medina, and the historic Royal Quarter. Continue to Volubilis to explore its impressive Roman ruins, ancient columns, and well-preserved mosaics before arriving in Fes.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Fes",
      },
      {
        day: 3,
        title: "Fes Guided City Tour",
        description:
          "Discover Fes, Morocco’s cultural and spiritual capital, with a private local guide. Explore Fes el-Bali, a UNESCO World Heritage Site, with its narrow streets, traditional souks, historic madrasas, artisan workshops, and famous Chouara Tannery. Visit Bou Inania Madrasa, Nejjarine Square, the surroundings of Al Quaraouiyine University, and traditional artisan quarters specializing in leather, pottery, textiles, and metalwork.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Fes",
      },
      {
        day: 4,
        title: "Fes → Ifrane → Beni Mellal → Marrakech",
        description:
          "Leave Fes and travel south through the scenic Middle Atlas Mountains. Stop in Ifrane, known as the “Switzerland of Morocco,” before continuing through the mountains toward Beni Mellal. Enjoy scenic stops along the way before continuing to Marrakech. Arrive in the Red City in the late afternoon and enjoy the evening at leisure.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 5,
        title: "Marrakech Guided City Tour",
        description:
          "Discover Marrakech, the famous Red City, with a private local guide. Visit the Koutoubia Mosque and Bahia Palace, then explore the historic Medina and colorful souks filled with Moroccan handicrafts, spices, leather goods, lanterns, and textiles. Continue to Jemaa el-Fna Square, the lively heart of Marrakech, and enjoy free time afterward.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 6,
        title: "Majorelle Garden → Agafay Desert Experience",
        description:
          "Enjoy a relaxed morning with a visit to the famous Majorelle Garden, known for its exotic plants and distinctive architecture. After some free time, leave Marrakech in the afternoon for the Agafay Desert. Enjoy a camel ride at sunset with views toward the Atlas Mountains. Continue with a traditional Moroccan dinner accompanied by music and entertainment under the stars before returning to Marrakech. Please note the Agafay Desert is a stone desert near Marrakech and is not a Sahara overnight experience.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 7,
        title: "Free Time in Marrakech → Casablanca",
        description:
          "Enjoy a free morning in Marrakech for shopping, exploring the Medina, or relaxing at your riad. For those interested, a traditional Moroccan hammam and spa experience can also be arranged. In the late afternoon, depart for Casablanca and check into a comfortable hotel near the airport.",
        mealPlan: "Breakfast",
        accommodation: "Hotel near Casablanca Airport",
      },
      {
        day: 8,
        title: "Casablanca Airport Departure",
        description:
          "After breakfast, enjoy some final time at the hotel before your private transfer to Mohammed V International Airport, according to your flight schedule. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
        mealPlan: "Breakfast",
      },
    ],
    included: [
      "7 nights in carefully selected hotels and charming riads",
      "Professional English-speaking driver-guide throughout the tour",
      "Licensed local guides in Casablanca, Rabat, Meknes, Volubilis, Fes, and Marrakech",
      "Daily breakfast",
      "1 traditional dinner in the Agafay Desert",
      "Private modern air-conditioned vehicle throughout the tour",
      "Airport transfers",
      "Fuel, tolls, and parking fees",
      "Guided Casablanca city tour",
      "Guided Rabat city tour",
      "Guided Meknes & Volubilis visit",
      "Guided Fes city tour",
      "Guided Marrakech city tour",
      "Sunset camel ride in the Agafay Desert",
      "Traditional dinner and entertainment in Agafay",
      "Entrance fees for included sites",
      "24/7 assistance throughout your journey",
      "Flexible stops along the route",
      "Assistance with luggage and hotel check-ins",
    ],
    excluded: [
      "Meals not listed and all drinks",
      "Personal expenses",
      "Optional activities",
      "Tips for driver and local guides",
    ],
    inclusionCategories: [
      {
        label: "Accommodation",
        items: ["7 nights in carefully selected hotels and charming riads"],
      },
      {
        label: "Guide",
        items: [
          "Professional English-speaking driver-guide throughout the tour",
          "Licensed local guides in Casablanca, Rabat, Meknes, Volubilis, Fes, and Marrakech",
        ],
      },
      {
        label: "Meals",
        items: ["Daily breakfast", "1 traditional dinner in the Agafay Desert"],
      },
      {
        label: "Transport",
        items: [
          "Private modern air-conditioned vehicle throughout the tour",
          "Airport transfers",
          "Fuel, tolls, and parking fees",
        ],
      },
      {
        label: "Activities Included",
        items: [
          "Guided Casablanca city tour",
          "Guided Rabat city tour",
          "Guided Meknes & Volubilis visit",
          "Guided Fes city tour",
          "Guided Marrakech city tour",
          "Sunset camel ride in the Agafay Desert",
          "Traditional dinner and entertainment in Agafay",
          "Entrance fees for included sites",
        ],
      },
      {
        label: "Additional Services",
        items: [
          "24/7 assistance throughout your journey",
          "Flexible stops along the route",
          "Assistance with luggage and hotel check-ins",
        ],
      },
    ],
    customizationNote:
      "Although this tour summarizes the route as Casablanca to Marrakech, the detailed itinerary finishes with a transfer to Casablanca Airport on Day 8. The Majorelle Garden is scheduled on Day 6 but is not listed explicitly under Activities Included; please confirm whether its admission is included. The Agafay Desert experience is an evening excursion near Marrakech and is not a Sahara overnight stay.",
    faqs: [
      {
        question: "Is the Agafay Desert the same as the Sahara?",
        answer:
          "No. Agafay is a stone desert close to Marrakech. This tour includes a sunset camel ride and dinner in Agafay, not an overnight Sahara experience.",
      },
    ],
  },
  {
    id: "6",
    slug: "12-days-private-morocco-tour-cities-sahara-atlas-mountains",
    title: "12-Day Private Morocco Tour: Cities, Sahara & Atlas Mountains",
    category: "grand-tours",
    departureCity: "Casablanca",
    durationDays: 12,
    durationNights: 11,
    maxGroupSize: 12,
    heroImage: IMAGES.palmOasisSunset,
    gallery: [IMAGES.palmOasisSunset, IMAGES.chefchaouen, IMAGES.casablanca, IMAGES.riad],
    overview:
      "Discover Morocco on a 12-day private guided tour from Casablanca to Marrakech, combining Imperial Cities, the blue streets of Chefchaouen, the historic Medina of Fes, the Sahara Desert, Skoura’s palm oasis, and the High Atlas Mountains. Travel from northern Morocco through the Middle Atlas and Sahara regions before reaching the remote mountain village of Imlil. Experience authentic Berber culture and mountain landscapes, then finish your journey with two days exploring the highlights of Marrakech. Although the route is summarized as Casablanca to Marrakech, the detailed itinerary finishes with a transfer to Casablanca Airport.",
    highlights: [
      "Explore Rabat, Morocco’s capital and Imperial City",
      "Discover the blue Medina of Chefchaouen",
      "Explore the historic Medina of Fes",
      "Travel through the Middle Atlas Mountains",
      "Discover Erfoud and the gateway to the Sahara",
      "Experience the golden dunes of Merzouga",
      "Enjoy a camel trek and desert sunset",
      "Discover the palm oasis and kasbahs of Skoura",
      "Stay in the High Atlas village of Imlil",
      "Meet local Berber communities and visit mountain villages",
      "Visit Majorelle Garden in Marrakech",
      "Explore Marrakech with a private local guide",
      "Private transportation and personalized service throughout",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Casablanca → Rabat",
        description:
          "Welcome to Morocco. Upon arrival at Casablanca Airport, meet your private driver-guide and begin your journey to Casablanca city center, Morocco’s economic capital. After checking into your hotel, enjoy some time to relax or begin exploring the city depending on your arrival time.",
        mealPlan: "Breakfast",
        accommodation: "Hotel in Casablanca",
      },
      {
        day: 2,
        title: "Casablanca → Rabat → Chefchaouen",
        description:
          "Today we will drive up to the north. We stop to explore the highlights of Rabat, including the Kasbah of the Udayas, Hassan Tower, and Mohammed V Mausoleum. Then continue through the Rif Mountains to Chefchaouen, Morocco’s famous blue city. Spend the afternoon with a local guide exploring its picturesque Medina, narrow blue streets, Plaza Outa el-Hammam, and historic Kasbah.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Chefchaouen",
      },
      {
        day: 3,
        title: "Chefchaouen → Fes",
        description:
          "Enjoy some free time in Chefchaouen before departing for Fes. Travel through northern Morocco and arrive in Fes, one of the country’s most important cultural and historic cities. Depending on arrival time, enjoy a first introduction to the Medina or relax at your riad.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Fes",
      },
      {
        day: 4,
        title: "Explore Fes",
        description:
          "Spend a full day discovering Fes el-Bali, one of the world’s largest medieval medinas. With a local guide, visit the Royal Palace gates, Jewish Quarter, traditional tanneries, Al Quaraouiyine University, artisan workshops, and colorful souks. Enjoy some free time in the afternoon to explore at your own pace.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Fes",
      },
      {
        day: 5,
        title: "Fes → Middle Atlas → Erfoud",
        description:
          "Depart Fes and travel through the scenic Middle Atlas Mountains. Stop in Ifrane and continue through the cedar forests near Azrou, where you may see Barbary macaques. Travel through Midelt and continue toward the Ziz Valley and the desert region. Arrive in Erfoud, famous for its fossils and as a gateway to the Sahara.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Hotel in Erfoud",
      },
      {
        day: 6,
        title: "Erfoud → Merzouga & Sahara Desert",
        description:
          "Continue from Erfoud to Merzouga, passing by Rissani village to explore the traditional markets before you embark on a four-hour desert exploration on a 4x4 adventure. Visit a nomad family and Khamlia village, enjoy traditional music and a local lunch, before beginning your camel trek at sunset. Ride across the golden dunes to your desert camp and enjoy a traditional dinner, local music, and an evening beneath the stars.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Luxury Sahara Desert Camp",
      },
      {
        day: 7,
        title: "Merzouga → Skoura",
        description:
          "Wake early to enjoy the spectacular Sahara sunrise before breakfast. Leave the desert behind and travel west through the dramatic landscapes of southern Morocco. Visit Todra Gorge, stretch your legs, and continue through the Dades region and along the Road of a Thousand Kasbahs and the Valley of Roses toward Skoura. Arrive in Skoura, a peaceful palm oasis known for its historic kasbahs and traditional landscapes.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Hotel in Skoura",
      },
      {
        day: 8,
        title: "Skoura → High Atlas → Imlil",
        description:
          "After breakfast, explore the beautiful Skoura Palm Oasis before continuing toward Ouarzazate, the gate to the desert. Visit the Atlas Studio if you wish and explore the UNESCO-listed Kasbah of Aït Benhaddou nearby, where many movies were produced, before driving into the High Atlas Mountains. Travel through scenic mountain roads and traditional Berber villages toward Imlil, a peaceful mountain village and gateway to Mount Toubkal. Check into your mountain accommodation and enjoy the fresh mountain air and spectacular scenery.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Mountain accommodation in Imlil",
      },
      {
        day: 9,
        title: "Imlil & Berber Villages",
        description:
          "Spend the day discovering the Imlil Valley and surrounding Berber villages. Enjoy a guided walk through mountain paths, terraced fields, and traditional villages while learning about local culture and everyday life. Stop for traditional Moroccan tea and enjoy a typical delicious lunch made by a local family. Then return to your hotel for a relaxing evening.",
        mealPlan: "Breakfast, Lunch & Dinner",
        accommodation: "Mountain accommodation in Imlil",
      },
      {
        day: 10,
        title: "Imlil → Marrakech & Majorelle Garden",
        description:
          "Leave the High Atlas Mountains and continue to Marrakech. After checking into your riad, visit the famous Majorelle Garden, known for its beautiful gardens, architecture, and distinctive artistic character. Enjoy the rest of the day at leisure to explore Marrakech or relax at your riad, or dine at one of the finest restaurants in the city as Marrakech offers the best.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 11,
        title: "Marrakech Guided City Tour",
        description:
          "Today you will discover the highlights of Marrakech with a private local guide. Visit Koutoubia Mosque, Bahia Palace, the historic Medina, and traditional souks. Continue to the famous Jemaa el-Fna Square, the heart of the Red City. Enjoy the afternoon and evening at leisure for shopping or further exploration.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 12,
        title: "Marrakech → Casablanca Airport",
        description:
          "Enjoy free time in Marrakech depending on your flight schedule. At the agreed time, your private driver will transfer you to Casablanca Airport for your departure flight. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
        mealPlan: "Breakfast",
      },
    ],
    included: [
      "11 nights in carefully selected riads, hotels, and luxury Sahara Desert camp",
      "Professional English-speaking private driver-guide",
      "Local guides in Rabat, Chefchaouen, Volubilis, Fes, Imlil, and Marrakech",
      "Daily breakfast",
      "5 dinners",
      "1 traditional lunch in the Imlil Valley",
      "Private modern air-conditioned vehicle throughout the tour",
      "Airport transfers",
      "Fuel, tolls, and parking fees",
      "Guided tour of Rabat",
      "Guided tour of Chefchaouen",
      "Guided tour of Volubilis",
      "Guided tour of Fes",
      "Camel trek in the Sahara Desert",
      "Skoura Palm Oasis visit",
      "Guided Imlil Valley and Berber village experience",
      "Majorelle Garden visit",
      "Guided Marrakech city tour",
      "24/7 local assistance throughout the tour",
      "Flexible stops along the journey",
      "Assistance with luggage and hotel check-ins",
    ],
    excluded: [
      "Not listed meals and all drinks",
      "Personal expenses",
      "Optional activities",
      "Tips for driver and local guides",
    ],
    inclusionCategories: [
      {
        label: "Accommodation",
        items: ["11 nights in carefully selected riads, hotels, and luxury Sahara Desert camp"],
      },
      {
        label: "Guide",
        items: [
          "Professional English-speaking private driver-guide",
          "Local guides in Rabat, Chefchaouen, Volubilis, Fes, Imlil, and Marrakech",
        ],
      },
      {
        label: "Meals",
        items: ["Daily breakfast", "5 dinners", "1 traditional lunch in the Imlil Valley"],
      },
      {
        label: "Transport",
        items: [
          "Private modern air-conditioned vehicle throughout the tour",
          "Airport transfers",
          "Fuel, tolls, and parking fees",
        ],
      },
      {
        label: "Activities Included",
        items: [
          "Guided tour of Rabat",
          "Guided tour of Chefchaouen",
          "Guided tour of Volubilis",
          "Guided tour of Fes",
          "Camel trek in the Sahara Desert",
          "Skoura Palm Oasis visit",
          "Guided Imlil Valley and Berber village experience",
          "Majorelle Garden visit",
          "Guided Marrakech city tour",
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
      "Although this tour summarizes the route as Casablanca to Marrakech, the detailed itinerary finishes with a transfer to Casablanca Airport on Day 12. Day 1 is headed “Arrival in Casablanca → Rabat,” but the narrative stays in Casablanca and Day 2 starts from Casablanca; the Day 1 overnight/start point needs confirmation. Volubilis is listed in the inclusions and local guides but is not scheduled in the daily route. Day 6 describes a 4x4 desert adventure and a local lunch, but the Activities Included list omits the 4x4 and the meal summary lists only the Imlil lunch; these need owner confirmation. A driver-guide accompanies you throughout; local guides are provided in Rabat, Chefchaouen, Volubilis, Fes, Imlil, and Marrakech.",
    faqs: [
      {
        question: "Does this tour end in Marrakech or Casablanca?",
        answer:
          "Although the route is summarized as Casablanca to Marrakech, the detailed itinerary finishes on Day 12 with a transfer to Casablanca Airport for your departure flight.",
      },
    ],
  },
];
