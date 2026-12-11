// Client-sourced grand tours (Batch 4: Tours 1–3).
// Structured records consumed by the shared tour-page template.
// No fixed price is supplied — use personalized quote wording.
// Specific tour exceptions override generic FAQ inclusions where they differ.
import { IMAGES } from "./images";
import type { Tour } from "./data";

export const CLIENT_GRAND_TOURS: Tour[] = [
  {
    id: "1",
    slug: "8-days-discover-morocco-tour-casablanca-to-marrakech",
    title: "8-Day Discover Morocco Tour from Casablanca to Marrakech",
    category: "grand-tours",
    departureCity: "Casablanca",
    durationDays: 8,
    durationNights: 7,
    maxGroupSize: 12,
    heroImage: IMAGES.coupleDesertSelfie,
    gallery: [IMAGES.coupleDesertSelfie, IMAGES.chefchaouen, IMAGES.desert, IMAGES.riad],
    overview:
      "Discover Morocco on an unforgettable private express tour from Casablanca to Marrakech, combining the blue streets of Chefchaouen, the historic cities of Fes and Meknes, the golden dunes of the Sahara Desert, dramatic mountain landscapes, and the famous UNESCO-listed Kasbah of Aït Benhaddou. Travel through the Rif and Middle Atlas Mountains, experience a camel trek in the Sahara, explore the Todra Gorge and Dades Valley, and cross the High Atlas Mountains before finishing in Marrakech.",
    highlights: [
      "Explore the blue-painted Medina of Chefchaouen",
      "Visit the Roman ruins of Volubilis",
      "Explore the medieval Medina of Fes with a local guide",
      "Travel through the Middle Atlas Mountains and Ziz Valley",
      "Enjoy a camel trek and sunset in the Sahara Desert",
      "Spend a night at a luxury desert camp under the stars",
      "Visit Todra Gorge and the Dades Valley",
      "Discover the UNESCO-listed Aït Benhaddou Kasbah",
      "Cross the High Atlas Mountains via Tizi n’Tichka Pass",
      "Explore Marrakech with a private local guide",
    ],
    itinerary: [
      {
        day: 1,
        title: "Casablanca to Chefchaouen",
        description:
          "Meet your private English-speaking driver-guide in Casablanca or at Casablanca airport and begin your journey north toward the beautiful Rif Mountains. Arrive in Chefchaouen in the afternoon and check into your riad. Later, enjoy a guided walking tour through the famous blue Medina, narrow streets, local markets, and historic Kasbah. The rest of the evening is free to explore or enjoy the views from a nearby viewpoint.",
        accommodation: "Riad in Chefchaouen",
      },
      {
        day: 2,
        title: "Chefchaouen to Volubilis, Meknes & Fes",
        description:
          "Enjoy some free time in Chefchaouen before continuing to Volubilis, an ancient Roman archaeological site and UNESCO World Heritage Site. Explore its impressive ruins and well-preserved mosaics. Continue to Meknes, one of Morocco’s four Imperial Cities, where you’ll discover highlights including Bab Mansour and the historic monuments of the city. Continue to Fes for the evening.",
        accommodation: "Riad in Fes",
      },
      {
        day: 3,
        title: "Fes Guided City Tour",
        description:
          "Explore the historic Fes el-Bali Medina with a licensed local guide. Discover the Al Quaraouiyine Mosque and University, Bou Inania Madrasa, Nejjarine Fountain, and the famous Chouara Tannery. Walk through the traditional artisan quarters, where craftsmen continue working with leather, pottery, metal, and textiles. Finish with a panoramic view over the ancient Medina.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Fes",
      },
      {
        day: 4,
        title: "Fes to Merzouga & Sahara Desert",
        description:
          "Leave Fes early and travel through the Middle Atlas Mountains. Stop in Ifrane for a short break and continue through the cedar forests near Azrou, where you will have the opportunity to see monkeys in the cedar trees, before reaching Midelt. Continue through the spectacular Ziz Valley, with its palm-filled oases and dramatic landscapes, before arriving in Merzouga. In the evening, begin your camel trek into the Erg Chebbi dunes. Watch the sunset before arriving at your desert camp for dinner, traditional music, and an unforgettable night beneath the stars.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Luxury Sahara Desert Camp",
      },
      {
        day: 5,
        title: "Merzouga to Todra Gorge & Dades Valley",
        description:
          "Wake early to enjoy the sunrise over the Sahara dunes before breakfast. Continue west toward Todra Gorge, one of southern Morocco’s most impressive natural landscapes. Enjoy a walk through the towering canyon before continuing through traditional villages and scenic landscapes toward the Dades Valley.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Hotel in the Dades Valley",
      },
      {
        day: 6,
        title: "Dades Valley to Ouarzazate, Aït Benhaddou & Marrakech",
        description:
          "Travel through the Valley of Roses toward Ouarzazate, often known as Morocco’s film capital. Continue to the iconic Aït Benhaddou Kasbah, a UNESCO World Heritage Site and one of Morocco’s most famous fortified villages. Explore the Kasbah with a local guide before crossing the High Atlas Mountains via the spectacular Tizi n’Tichka Pass. Arrive in Marrakech in the evening.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 7,
        title: "Marrakech Guided City Tour",
        description:
          "Discover the highlights of Marrakech, the Red City, with a private local guide. Visit Koutoubia Mosque, Bahia Palace, the colorful souks, and the lively Jemaa el-Fna Square. You can also visit the Majorelle Garden if desired, with entrance tickets available separately. Enjoy the afternoon at leisure for shopping, relaxation, or exploring Marrakech at your own pace.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 8,
        title: "Departure from Marrakech",
        description:
          "Enjoy free time in Marrakech depending on your flight schedule. At the agreed time, your private driver will transfer you to Marrakech Airport. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
        mealPlan: "Breakfast",
      },
    ],
    included: [
      "7 nights in carefully selected riads, hotels, and a luxury Sahara desert camp",
      "Professional English-speaking private driver-guide throughout the tour",
      "Local expert guides in Chefchaouen, Volubilis, Fes, Aït Benhaddou, and Marrakech",
      "Daily breakfast",
      "2 dinners: Sahara Desert and Dades Valley",
      "Private comfortable air-conditioned minivan throughout the tour",
      "Airport transfers; fuel, tolls, and parking fees",
      "Guided walking tour of Chefchaouen; guided visit to Volubilis; guided tour of Fes",
      "Camel trek in the Sahara Desert; visit to Todra Gorge",
      "Guided visit of Aït Benhaddou; guided tour of Marrakech",
      "Included entrance fees for the sites mentioned in the itinerary",
      "24/7 assistance throughout your trip; flexible stops along the journey",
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
        items: ["7 nights in carefully selected riads, hotels, and a luxury Sahara desert camp"],
      },
      {
        label: "Guide",
        items: [
          "Professional English-speaking private driver-guide throughout the tour",
          "Local expert guides in Chefchaouen, Volubilis, Fes, Aït Benhaddou, and Marrakech",
        ],
      },
      {
        label: "Meals",
        items: ["Daily breakfast", "2 dinners: Sahara Desert and Dades Valley"],
      },
      {
        label: "Transport",
        items: [
          "Private comfortable air-conditioned minivan throughout the tour",
          "Airport transfers",
          "Fuel, tolls, and parking fees",
        ],
      },
      {
        label: "Activities Included",
        items: [
          "Guided walking tour of Chefchaouen",
          "Guided visit to Volubilis",
          "Guided tour of Fes",
          "Camel trek in the Sahara Desert",
          "Visit to Todra Gorge",
          "Guided visit of Aït Benhaddou",
          "Guided tour of Marrakech",
          "Included entrance fees for the sites mentioned in the itinerary",
        ],
      },
      {
        label: "Additional Services",
        items: [
          "24/7 assistance throughout your trip",
          "Flexible stops along the journey",
          "Assistance with luggage and hotel check-ins",
        ],
      },
    ],
    customizationNote:
      "Majorelle Garden entrance tickets are not included and are available separately. Entrance fees are included only for the sites specifically mentioned in the itinerary.",
    faqs: [
      {
        question: "Is this tour completely private?",
        answer:
          "Yes. This is a 100% private tour with your own driver-guide and vehicle, customizable to your interests and pace.",
      },
    ],
  },
  {
    id: "2",
    slug: "9-days-private-morocco-tour-imperial-cities-sahara-mountains",
    title: "9-Day Private Morocco Tour: Imperial Cities, Sahara & Mountains",
    category: "grand-tours",
    departureCity: "Casablanca",
    durationDays: 9,
    durationNights: 8,
    maxGroupSize: 12,
    heroImage: IMAGES.camelRiderDesert,
    gallery: [IMAGES.camelRiderDesert, IMAGES.casablanca, IMAGES.riad, IMAGES.chefchaouen],
    overview:
      "Discover Morocco on a private journey from Casablanca to Marrakech, combining imperial cities, the Sahara Desert, dramatic mountain landscapes, traditional villages, and Marrakech. Explore the ancient Roman ruins of Volubilis and historic Fes, travel through the Middle Atlas Mountains to the Sahara Desert, then continue through Todra Gorge and the Dades Valley into the remote High Atlas. Experience local life in Aït Bougamez before finishing with a transfer to Casablanca Airport.",
    highlights: [
      "Visit Volubilis and the Imperial City of Meknes",
      "Explore the medieval Medina of Fes",
      "Travel through the Middle Atlas Mountains",
      "Camel trek and luxury desert camp in Erg Chebbi",
      "Visit Todra Gorge and Dades Valley",
      "Discover Aït Bougamez, the High Atlas “Happy Valley”",
      "Hike through traditional mountain villages and encounter locals living their real daily life",
      "Visit the spectacular Ouzoud Waterfalls",
      "Explore Marrakech with a private local guide",
    ],
    itinerary: [
      {
        day: 1,
        title: "Casablanca to Fes via Volubilis & Meknes",
        description:
          "Your private driver-guide will meet you at Casablanca Airport and begin your journey toward Fes. Depending on your arrival time you may have the chance to visit Hassan II Mosque in Casablanca. Stop in Meknes, one of Morocco’s four Imperial Cities, to visit the highlights including Bab Mansour and the Granary. Continue to the ancient Roman ruins of Volubilis, where a local guide will introduce you to the history and impressive mosaics of the site, before driving to Fes for your overnight stay.",
        accommodation: "Riad in Fes",
      },
      {
        day: 2,
        title: "Explore Fes, Morocco’s Medieval City",
        description:
          "Today you will discover Fes with a private local guide. Explore the historic Medina, visit the exterior of the Royal Palace, see traditional mosaic craftsmanship and the famous tanneries, and wander through the colorful souks including the historical sites in the Medina. You’ll have time to experience the atmosphere of one of Morocco’s most important cultural and historic cities.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Fes",
      },
      {
        day: 3,
        title: "Fes to Merzouga & Sahara Desert",
        description:
          "Leave Fes behind and travel south through the Middle Atlas Mountains. Stop in Ifrane, visit the cedar forest where Barbary macaques can often be seen, and continue through Midelt and the spectacular Ziz Valley. Arrive in Merzouga in the afternoon and begin your camel trek into the Erg Chebbi dunes. Watch the sunset over the Sahara before reaching your luxury desert camp for dinner and traditional music under the stars.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Luxury Sahara Desert Camp",
      },
      {
        day: 4,
        title: "Merzouga to Todra Gorge & Dades Valley",
        description:
          "Start the morning with an unforgettable Sahara sunrise before leaving Merzouga. Travel through the desert landscapes toward Tinghir and visit the impressive Todra Gorge, one of southern Morocco’s most spectacular natural sites. Enjoy a walk through the gorge before continuing through the Dades Valley to your hotel in the heart of the valley.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Hotel in the Dades Valley",
      },
      {
        day: 5,
        title: "Dades Valley to Aït Bougamez",
        description:
          "Today, travel into the High Atlas Mountains where you will reach 3,005 m altitude through the beautiful M’Goun Valley. The route is less touristy and takes you through remote landscapes and traditional Berber villages, with opportunities to see local mountain life along the way and nomads. Continue toward Aït Bougamez, known as the Happy Valley, surrounded by impressive peaks, terraced fields, and traditional mud-brick villages. Settle for the night at a guesthouse in the heart of the valley.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Guesthouse in Aït Bougamez",
      },
      {
        day: 6,
        title: "Aït Bougamez Hiking & Local Experience",
        description:
          "Today you will spend the day discovering the Happy Valley with a local guide. Walk through traditional villages and agricultural fields while learning about the lifestyle and traditions of the local communities. Enjoy a traditional lunch made by a local family, then continue to the Sidi Moussa Granary for panoramic views across the valley. You can also see ancient dinosaur footprints in the surrounding landscape.",
        mealPlan: "Breakfast, Lunch & Dinner",
        accommodation: "Guesthouse in Aït Bougamez",
      },
      {
        day: 7,
        title: "Aït Bougamez to Ouzoud Waterfalls & Marrakech",
        description:
          "Leave the High Atlas and travel toward the spectacular Ouzoud Waterfalls, among Morocco’s most impressive natural attractions. Enjoy a guided walk around the waterfalls and down toward the river. After some time to enjoy the scenery and lunch in front of the waterfall, continue to Marrakech. The evening is free to relax or explore the city independently.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 8,
        title: "Marrakech Guided Tour",
        description:
          "Discover the highlights of Marrakech with a private local guide. Visit Koutoubia Mosque, Bahia Palace, El Badi Palace, and the colorful souks of the Medina. Finish at the famous Djemaa el-Fna Square, the heart of Marrakech, before enjoying a free evening to experience the city at your own pace.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 9,
        title: "Marrakech to Casablanca Airport",
        description:
          "Enjoy some free time in Marrakech depending on your departure flight. At the agreed time, your private driver will transfer you to Casablanca Airport. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
        mealPlan: "Breakfast",
      },
    ],
    included: [
      "8 nights in carefully selected riads, guesthouses, mountain lodges, and a luxury Sahara desert camp",
      "Professional English- and Spanish-speaking private driver-guide throughout the tour",
      "Local expert guides in Fes, Aït Bougamez, Ouzoud Waterfalls, and Marrakech",
      "Daily breakfast",
      "4 dinners",
      "1 traditional lunch with a local family in Aït Bougamez",
      "Private modern, air-conditioned vehicle throughout the tour",
      "Airport transfers; fuel, parking, and standard transportation expenses",
      "Guided visit to Volubilis; Fes guided tour; camel trek in the Sahara Desert",
      "Todra Gorge visit; guided hiking experience in Aït Bougamez",
      "Local family experience and traditional lunch; Ouzoud Waterfalls visit; Marrakech guided tour",
      "24/7 assistance throughout your trip; flexible stops along the journey",
      "Assistance with luggage and hotel check-ins; all applicable local taxes and service charges",
    ],
    excluded: [
      "Not listed meals and all drinks",
      "Personal expenses",
      "Tips for driver and local guides",
      "Optional activities",
    ],
    inclusionCategories: [
      {
        label: "Accommodation",
        items: [
          "8 nights in carefully selected riads, guesthouses, mountain lodges, and a luxury Sahara desert camp",
        ],
      },
      {
        label: "Guide",
        items: [
          "Professional English- and Spanish-speaking private driver-guide throughout the tour",
          "Local expert guides in Fes, Aït Bougamez, Ouzoud Waterfalls, and Marrakech",
        ],
      },
      {
        label: "Meals",
        items: [
          "Daily breakfast",
          "4 dinners",
          "1 traditional lunch with a local family in Aït Bougamez",
        ],
      },
      {
        label: "Transport",
        items: [
          "Private modern, air-conditioned vehicle throughout the tour",
          "Airport transfers",
          "Fuel, parking, and standard transportation expenses",
        ],
      },
      {
        label: "Activities Included",
        items: [
          "Guided visit to Volubilis",
          "Fes guided tour",
          "Camel trek in the Sahara Desert",
          "Todra Gorge visit",
          "Guided hiking experience in Aït Bougamez",
          "Local family experience and traditional lunch",
          "Ouzoud Waterfalls visit",
          "Marrakech guided tour",
        ],
      },
      {
        label: "Additional Services",
        items: [
          "24/7 assistance throughout your trip",
          "Flexible stops along the journey",
          "Assistance with luggage and hotel check-ins",
          "All applicable local taxes and service charges",
        ],
      },
    ],
    customizationNote:
      "Although this tour summarizes the route as Casablanca to Marrakech, the detailed itinerary finishes with a transfer to Casablanca Airport on Day 9. Your driver-guide speaks English and Spanish; local expert guides are provided in Fes, Aït Bougamez, Ouzoud Waterfalls, and Marrakech.",
    faqs: [
      {
        question: "What languages does the driver-guide speak?",
        answer:
          "Your private driver-guide speaks both English and Spanish throughout the tour. Local expert guides are provided in Fes, Aït Bougamez, Ouzoud Waterfalls, and Marrakech.",
      },
    ],
  },
  {
    id: "3",
    slug: "10-days-classic-private-morocco-tour-from-casablanca",
    title: "10-Day Classic Private Morocco Tour from Casablanca",
    category: "grand-tours",
    departureCity: "Casablanca",
    durationDays: 10,
    durationNights: 9,
    maxGroupSize: 12,
    heroImage: IMAGES.camelRiderPortrait,
    gallery: [IMAGES.camelRiderPortrait, IMAGES.casablanca, IMAGES.desert, IMAGES.riad],
    overview:
      "Experience the highlights of Morocco on a fully guided private 10-day tour from Casablanca. Discover the Imperial Cities of Rabat, Fes, and Marrakech, explore the blue streets of Chefchaouen, visit the ancient Roman ruins of Volubilis, and journey through the Middle Atlas Mountains to the Sahara Desert. Enjoy a 4x4 desert adventure, meet nomadic families, experience Gnaoua music in Khamlia, ride camels across the Erg Chebbi dunes, and continue through Todra Gorge, the Dades Valley, and the High Atlas Mountains before finishing with a transfer to Casablanca Airport.",
    highlights: [
      "Explore Casablanca and the Imperial City of Rabat",
      "Discover the blue Medina of Chefchaouen",
      "Visit the Roman ruins of Volubilis and Imperial Meknes",
      "Explore the historic Medina of Fes with a local guide",
      "Travel through the Middle Atlas Mountains and cedar forests",
      "Experience a 4x4 Sahara Desert adventure",
      "Visit a traditional nomadic family and Khamlia village",
      "Enjoy a sunset camel trek and luxury desert camp",
      "Discover Todra Gorge and the Dades Valley",
      "Visit Ouarzazate and the UNESCO-listed Aït Benhaddou",
      "Cross the High Atlas Mountains via Tizi n’Tichka Pass",
      "Explore Marrakech with a private local guide",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Casablanca & Transfer to Rabat",
        description:
          "Welcome to Morocco. Upon arrival at Casablanca Airport, your private driver-guide will meet you and transfer you to Rabat. Check into your hotel and enjoy a relaxing evening.",
        accommodation: "Hotel in Rabat",
      },
      {
        day: 2,
        title: "Rabat to Chefchaouen",
        description:
          "Begin the day with a guided tour of Rabat, Morocco’s modern capital and one of its historic Imperial Cities. Visit the Kasbah of the Udayas, Hassan Tower, and the Mausoleum of Mohammed V. Continue north through the Rif Mountains to Chefchaouen, famous for its blue-washed streets and mountain setting. Meet your local guide to explore the Medina, Plaza Outa el-Hammam, Kasbah, and local artisan shops. In the evening, walk up toward the Spanish Mosque for panoramic sunset views.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Chefchaouen",
      },
      {
        day: 3,
        title: "Chefchaouen to Fes via Volubilis & Meknes",
        description:
          "Enjoy some free time in Chefchaouen to explore on your own before continuing to Volubilis, a UNESCO World Heritage Site and one of Morocco’s most important Roman archaeological sites. Continue to Fes and check into your riad in the heart of the Medina.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Fes",
      },
      {
        day: 4,
        title: "Fes Guided City Tour",
        description:
          "Discover Fes with a knowledgeable local guide. Visit the Royal Palace exterior gates, the historic Jewish Quarter, and a traditional mosaic workshop before entering the fascinating Medina. Explore highlights including Al Quaraouiyine University, the famous tanneries, traditional souks, and artisan workshops. Enjoy the afternoon at leisure to relax, shop, or explore Fes independently.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Fes",
      },
      {
        day: 5,
        title: "Fes to Erfoud & the Sahara Region",
        description:
          "Depart Fes early and travel through the scenic Middle Atlas Mountains. Stop in Ifrane, known for its alpine-style architecture, then continue through cedar forests where you may see Barbary macaques. Travel through Midelt and continue toward the Ziz Valley, with a scenic stop for photographs. Continue toward Erfoud, at the edge of the Sahara region, and check into your accommodation for the evening.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Hotel in Erfoud",
      },
      {
        day: 6,
        title: "Sahara Desert Adventure & Camel Trek",
        description:
          "After breakfast, continue to Merzouga and begin your Sahara adventure with a private 4x4 excursion through the Erg Chebbi dunes. Visit a traditional nomadic family and learn about life in the desert before continuing to Khamlia Village, famous for its Gnaoua music and cultural traditions. Return to your riad for some time to relax before beginning your camel trek at sunset. Ride across the golden dunes to your desert camp, where you’ll enjoy dinner, traditional music, and an evening beneath the stars.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Luxury Sahara Desert Camp",
      },
      {
        day: 7,
        title: "Merzouga to Todra Gorge & Dades Valley",
        description:
          "After breakfast, leave the Sahara and travel toward the spectacular Todra Gorge. Enjoy a walk between its dramatic canyon walls before continuing through the Valley of Roses and traditional Berber villages. Arrive in the Dades Valley and enjoy a relaxing evening surrounded by impressive rock formations and mountain scenery.",
        mealPlan: "Breakfast & Dinner",
        accommodation: "Hotel in the Dades Valley",
      },
      {
        day: 8,
        title: "Dades Valley to Marrakech via Ouarzazate & Aït Benhaddou",
        description:
          "Travel through the Valley of Roses toward Ouarzazate, known as the Gateway to the Sahara and Morocco’s film capital. You may visit the film studios if interested. Continue to Aït Benhaddou, a UNESCO World Heritage Site and one of Morocco’s most famous fortified villages. Explore the historic Kasbah before crossing the High Atlas Mountains via the spectacular Tizi n’Tichka Pass. Arrive in Marrakech in the late afternoon.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 9,
        title: "Marrakech Guided City Tour",
        description:
          "Discover Marrakech with a private local guide. Visit Koutoubia Mosque, Bahia Palace, and the colorful souks of the Medina. Enjoy free time in the afternoon for shopping or relaxation, or choose to visit the Majorelle Garden. In the evening, experience the lively atmosphere of Jemaa el-Fna Square.",
        mealPlan: "Breakfast",
        accommodation: "Riad in Marrakech",
      },
      {
        day: 10,
        title: "Marrakech to Casablanca Airport",
        description:
          "Enjoy some free time depending on your flight schedule before your private transfer to Casablanca Airport. Take home unforgettable memories of Morocco’s Imperial Cities, blue mountain towns, ancient heritage, and Sahara landscapes. Please note we have only included the main highlights. There may be other stops of interest which you are free to accept or pass by as you like. Your driver will discuss these with you to plan your day.",
        mealPlan: "Breakfast",
      },
    ],
    included: [
      "9 nights in carefully selected hotels, riads, and a luxury Sahara Desert camp",
      "Professional English-speaking private driver-guide throughout the tour",
      "Local expert guides in Rabat, Chefchaouen, Fes, Aït Benhaddou, and Marrakech",
      "Daily breakfast",
      "3 dinners",
      "Private comfortable air-conditioned vehicle throughout the tour",
      "Airport transfers; fuel, tolls, and parking fees",
      "Guided tour of Rabat; guided walking tour of Chefchaouen; guided visit to Volubilis",
      "Guided tour of Fes; Sahara 4x4 desert excursion; nomadic family visit",
      "Gnaoua music experience in Khamlia; camel trek in the Sahara; visit to Todra Gorge",
      "Guided visit of Aït Benhaddou; guided tour of Marrakech; entrance fees for included sites",
      "24/7 assistance throughout your trip; flexible stops along the journey",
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
        items: ["9 nights in carefully selected hotels, riads, and a luxury Sahara Desert camp"],
      },
      {
        label: "Guide",
        items: [
          "Professional English-speaking private driver-guide throughout the tour",
          "Local expert guides in Rabat, Chefchaouen, Fes, Aït Benhaddou, and Marrakech",
        ],
      },
      {
        label: "Meals",
        items: ["Daily breakfast", "3 dinners"],
      },
      {
        label: "Transport",
        items: [
          "Private comfortable air-conditioned vehicle throughout the tour",
          "Airport transfers",
          "Fuel, tolls, and parking fees",
        ],
      },
      {
        label: "Activities Included",
        items: [
          "Guided tour of Rabat",
          "Guided walking tour of Chefchaouen",
          "Guided visit to Volubilis",
          "Guided tour of Fes",
          "Sahara 4x4 desert excursion",
          "Nomadic family visit",
          "Gnaoua music experience in Khamlia",
          "Camel trek in the Sahara",
          "Visit to Todra Gorge",
          "Guided visit of Aït Benhaddou",
          "Guided tour of Marrakech",
          "Entrance fees for included sites",
        ],
      },
      {
        label: "Additional Services",
        items: [
          "24/7 assistance throughout your trip",
          "Flexible stops along the journey",
          "Assistance with luggage and hotel check-ins",
        ],
      },
    ],
    customizationNote:
      "Although this tour summarizes the route as Casablanca to Marrakech, the detailed itinerary finishes with a transfer to Casablanca Airport on Day 10. Meknes is named in the Day 3 heading and highlights; no specific activities are described for Meknes in the Day 3 narrative. This is a fully guided private tour with local expert guides in Rabat, Chefchaouen, Fes, Aït Benhaddou, and Marrakech.",
    faqs: [
      {
        question: "Is this a fully guided tour?",
        answer:
          "Yes. This is a fully guided private tour with a professional English-speaking driver-guide throughout, plus local expert guides in Rabat, Chefchaouen, Fes, Aït Benhaddou, and Marrakech.",
      },
    ],
  },
];
