// General FAQ (15 topic groups) and shared Tour FAQ (11 topic groups)
// Source: client-supplied FAQ content. Grammar/capitalization corrected;
// substantive details preserved. Gmail-generated Google Maps link removed
// from the Fes question. No invented prices, assurances, or credentials.

export interface FaqItem {
  question: string;
  answer: string[];
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

// ---------------------------------------------------------------------------
// GENERAL FAQ — 15 topic groups
// ---------------------------------------------------------------------------
export const GENERAL_FAQ_GROUPS: FaqGroup[] = [
  {
    id: "why-morocco",
    title: "1. Why Morocco?",
    items: [
      {
        question: "Why should I choose Morocco for my next tour?",
        answer: [
          "Morocco offers an extraordinary combination of ancient cities, dramatic landscapes, rich culture, and warm hospitality. In one journey, you can explore Marrakech and Fes, cross the Atlas Mountains, experience the Sahara Desert, visit traditional villages, and relax along the Atlantic coast.",
          "At Morocco Flawless Travel, we specialize in private and tailor-made Morocco tours designed around your interests, travel dates, preferred accommodation, and pace. Whether you are looking for a luxury Morocco tour, a Sahara Desert experience, a family holiday, or a completely customized itinerary, we can create a journey around you.",
        ],
      },
    ],
  },
  {
    id: "where-to-go",
    title: "2. Where to Go?",
    items: [
      {
        question: "Where should I go in Morocco?",
        answer: [
          "Morocco is remarkably diverse. Popular destinations include Marrakech, Fes, Casablanca, Rabat, Chefchaouen, the Atlas Mountains, the Sahara Desert, the Dades Valley, Ouarzazate, and Essaouira.",
          "Each region offers a different experience, from historic medinas and cultural landmarks to mountain landscapes, desert scenery, and Atlantic beaches. Your itinerary can be tailored according to your interests, travel dates, and available time.",
        ],
      },
    ],
  },
  {
    id: "when-to-visit",
    title: "3. When to Visit?",
    items: [
      {
        question: "When is the best time to visit Morocco?",
        answer: [
          "Morocco can be enjoyed throughout the year, but the best time depends on the regions you plan to visit. Spring and autumn generally offer comfortable temperatures for touring, while summer can be particularly hot in inland and desert regions.",
          "Coastal destinations tend to have milder temperatures, while mountain and desert areas can experience significant differences between daytime and nighttime temperatures.",
        ],
      },
    ],
  },
  {
    id: "how-many-days",
    title: "4. How Many Days?",
    items: [
      {
        question: "How many days do I need for a Morocco tour?",
        answer: [
          "It depends on how much of Morocco you would like to experience.",
          "Less than 7 days: Best for focusing on one region, such as Marrakech and the south or Casablanca, Chefchaouen, and Fes.",
          "7–10 days: Ideal for combining several major destinations at a comfortable pace.",
          "2 weeks or more: Perfect for combining imperial cities, the Atlas Mountains, Sahara Desert, southern Morocco, and the Atlantic coast. We can also create shorter or longer private itineraries based on your schedule.",
        ],
      },
    ],
  },
  {
    id: "what-to-do",
    title: "5. What to Do?",
    items: [
      {
        question: "What are the best things to do in Morocco?",
        answer: [
          "Morocco offers experiences for every type of traveler. Explore historic medinas and souks, discover traditional crafts, hike or bike in the Atlas Mountains, ride camels in the Sahara, enjoy Moroccan cuisine, visit traditional villages, or relax along the Atlantic coast. Your activities can be selected and combined according to your interests rather than following a fixed itinerary.",
        ],
      },
    ],
  },
  {
    id: "is-morocco-safe",
    title: "6. Is Morocco Safe?",
    items: [
      {
        question: "Is Morocco safe for tourists?",
        answer: [
          "Morocco is a popular international tourist destination visited by travelers from around the world. As with traveling anywhere, normal precautions, awareness of your surroundings, and respect for local customs are recommended. With a private tour, an experienced driver and licensed local guides also provide additional convenience and support throughout your journey.",
        ],
      },
    ],
  },
  {
    id: "how-to-get-around",
    title: "7. How to Get Around?",
    items: [
      {
        question: "How do I get around Morocco?",
        answer: [
          "The best way to explore Morocco, particularly when visiting several regions, is often with a private vehicle and experienced local driver. This provides flexibility and makes it easier to reach destinations such as the Sahara Desert, Atlas Mountains, valleys, and remote villages. Major cities such as Casablanca, Fes, and Marrakech are also well connected by trains and buses. Private transportation is particularly convenient when combining multiple destinations.",
        ],
      },
    ],
  },
  {
    id: "do-i-need-a-guide",
    title: "8. Do I Need a Guide?",
    items: [
      {
        question: "Do I need a tour guide in Morocco?",
        answer: [
          "You can explore Morocco independently, but a professional local guide can make your experience much more informative, enjoyable, and stress-free.",
          "Licensed guides can explain the history, architecture, traditions, and culture behind the places you visit. In cities such as Fes and Marrakech, a knowledgeable guide can also make exploring the historic medinas easier and more comfortable.",
        ],
      },
      {
        question: "What is it like to tour the Fes medina in Morocco?",
        answer: [
          "Fes is one of Morocco's most fascinating historic cities and is famous for its ancient medina, traditional crafts, tanneries, souks, and historic architecture. Exploring Fes with a licensed local guide allows you to discover important landmarks while learning about the city's history, traditions, craftsmanship, and daily life.",
        ],
      },
    ],
  },
  {
    id: "customize-tour",
    title: "9. Can I Customize My Tour?",
    items: [
      {
        question: "Can I customize my Morocco tour?",
        answer: [
          "Yes. Private travel is at the heart of what we do. Your itinerary can be customized around your travel dates, interests, preferred pace, accommodation style, activities, and budget. You can also modify the duration, destinations, activities, and accommodation arrangements to create a journey that is genuinely suited to you.",
        ],
      },
      {
        question: "Can I skip certain activities if I prefer to relax?",
        answer: [
          "Yes. Your tour is private and flexible, so you can choose to skip activities and enjoy additional free time. Simply let your guide know, preferably at least one day in advance, so we can adjust the itinerary when possible.",
        ],
      },
      {
        question: "How much walking is involved in a Morocco tour?",
        answer: [
          "Our tours generally involve moderate walking, particularly when exploring historic medinas and cultural sites in cities such as Fes and Marrakech. Some attractions and medinas are pedestrian-only, so comfortable walking shoes are highly recommended.",
        ],
      },
    ],
  },
  {
    id: "accommodation-flexibility",
    title: "10. Accommodation & Flexibility",
    items: [
      {
        question: "Are the hotels centrally located?",
        answer: [
          "Yes. We carefully select boutique hotels and riads that are centrally located or conveniently positioned near the main attractions and historic areas whenever possible. Accommodation is selected according to the itinerary, destination, availability, and the style of experience you prefer.",
        ],
      },
      {
        question: "Can I request different room arrangements or accommodation styles?",
        answer: [
          "Yes. We can accommodate different room arrangements and preferences whenever availability allows. Whether you prefer boutique riads, comfortable hotels, luxury properties, or a particular room configuration, we will take your preferences into consideration when planning your tour.",
        ],
      },
    ],
  },
  {
    id: "sahara-atlas",
    title: "11. Sahara & Atlas Mountains",
    items: [
      {
        question: "Is it worth adding the Sahara Desert to my Morocco tour?",
        answer: [
          "For many travelers, absolutely. The Sahara is one of Morocco's most memorable experiences, offering spectacular landscapes, camel rides, sunsets, traditional music, and overnight stays in desert camps. We recommend experiencing the Sahara as part of a wider Morocco journey, combining it with the imperial cities, Atlas Mountains, traditional villages, and southern landscapes.",
        ],
      },
      {
        question: "How hot is the Sahara Desert in Morocco?",
        answer: [
          "Temperatures vary considerably depending on the season. Summer days can be extremely hot, while spring and autumn generally offer more comfortable conditions. Winter days can be pleasant, but temperatures can become quite cold after sunset. We plan desert activities with the season and weather conditions in mind.",
        ],
      },
      {
        question: "What should I wear for a Morocco desert experience?",
        answer: [
          "Wear comfortable, breathable clothing and sturdy shoes suitable for walking on sand and uneven ground. A scarf can help protect you from the sun and wind, particularly during a camel ride. We recommend dressing in layers because desert temperatures can change significantly between day and night. Sunglasses, sunscreen, and a hat are also useful.",
        ],
      },
      {
        question: "Is it safe to tour the Atlas Mountains in Morocco?",
        answer: [
          "The Atlas Mountains are a popular destination offering beautiful valleys, traditional villages, hiking routes, and spectacular scenery. Mountain conditions can vary depending on the season and location. Our experienced drivers and local professionals know the mountain routes and destinations and can adapt the itinerary when weather or road conditions require it.",
        ],
      },
    ],
  },
  {
    id: "culture-food",
    title: "12. Culture & Food",
    items: [
      {
        question: "What is Moroccan food like on a tour?",
        answer: [
          "Moroccan cuisine is an important part of the travel experience. Depending on your itinerary, you can enjoy traditional dishes such as tagine, couscous, pastilla, harira, Moroccan salads, and freshly baked bread. In the desert and rural areas, you may also have opportunities to experience traditional Amazigh dishes and cooking styles.",
        ],
      },
      {
        question: "What clothes should I wear when touring Morocco?",
        answer: [
          "Morocco is culturally diverse, and modest clothing is generally appreciated, particularly when visiting traditional neighborhoods, villages, religious sites, and rural areas. Lightweight, breathable clothing is ideal during warmer months. We recommend covering your shoulders and knees when visiting more conservative areas and choosing comfortable clothing suitable for walking.",
        ],
      },
      {
        question: "Can tourists visit mosques in Morocco?",
        answer: [
          "Most mosques in Morocco are places of worship and are not open to non-Muslim visitors. One notable exception is the Hassan II Mosque in Casablanca, which offers guided visits to non-Muslim visitors at designated times.",
        ],
      },
    ],
  },
  {
    id: "packing-practical",
    title: "13. Packing & Practical Information",
    items: [
      {
        question: "What should I pack for a Morocco tour?",
        answer: [
          "Pack comfortable, versatile clothing suitable for different climates and activities. Lightweight layers, comfortable walking shoes, sunglasses, sunscreen, and a hat are useful throughout the year. If your itinerary includes the Atlas Mountains or Sahara Desert, bring a warm layer or light jacket because temperatures can vary considerably between day and night. A small day bag, reusable water bottle, and personal medication can also be useful.",
        ],
      },
      {
        question: "Is tap water safe to drink in Morocco?",
        answer: [
          "We recommend drinking bottled water during your trip. Bottled water is provided in your private vehicle throughout our tours.",
        ],
      },
    ],
  },
  {
    id: "guides-drivers-tipping",
    title: "14. Guides, Drivers & Tipping",
    items: [
      {
        question: "How much does a tour guide cost in Morocco?",
        answer: [
          "The cost of a tour guide depends on the city, duration, language, and type of experience. With Morocco Flawless Travel, licensed local guides are included in selected itineraries and sightseeing experiences where a specialist guide is recommended. We arrange the guides in advance so you do not need to find one locally.",
        ],
      },
      {
        question: "How much should I tip a tour guide in Morocco?",
        answer: [
          "Tipping is not mandatory, but it is a common way to show appreciation for excellent service. For private tours, many travelers tip their guide at the end of the experience based on the quality of their service, knowledge, and support. Guides and drivers are generally tipped separately.",
        ],
      },
      {
        question: "How much should I tip a tour driver in Morocco?",
        answer: [
          "A tip for your driver is appreciated when you receive excellent service. You can consider the length of your trip, the level of service, and how helpful and professional your driver has been throughout your journey. We do offer tipping guidelines before the tour starts.",
        ],
      },
      {
        question: "Do I need to book optional activities in advance?",
        answer: [
          "Most optional activities can be arranged during your tour with assistance from your guide. Your guide can provide information about available activities, prices, and schedules. For popular activities or travel during peak periods, booking in advance is recommended because availability may be limited. We can also arrange selected activities as part of your booking.",
        ],
      },
      {
        question: "What should I do if I encounter an unlicensed tour guide in Morocco?",
        answer: [
          "Officially licensed tourist guides are trained and authorized to provide professional guiding services. In your free time, if someone approaches you claiming to be a guide, particularly in a historic medina, you can politely decline if you already have arrangements. Morocco Flawless Travel works with licensed local guides for the guided experiences included in our tours.",
        ],
      },
    ],
  },
  {
    id: "emergencies-support",
    title: "15. Emergencies & Support",
    items: [
      {
        question: "What should I do in case of a medical emergency during my tour?",
        answer: [
          "Your guide and our support team will assist you in accessing appropriate medical care in the event of an emergency. Major Moroccan cities have hospitals and medical facilities. We strongly recommend having travel insurance that includes medical coverage for the duration of your trip.",
        ],
      },
      {
        question: "24/7 Emergency Support",
        answer: [
          "Need urgent assistance during your trip? Our team is available 24/7 at +212 630 373 745.",
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// SHARED TOUR FAQ — 11 topic groups (reused on every tour detail page)
// Payment wording aligned with established Terms copy (25% deposit, balance
// due 30 days before, full payment within 30 days). Multi-currency / split
// payment capabilities are NOT confirmed as connected, so wording refers to
// arrangements confirmed with the team. Cancellation answers link to /terms.
// ---------------------------------------------------------------------------
export const TOUR_FAQ_GROUPS: FaqGroup[] = [
  {
    id: "tour-pricing",
    title: "1. Tour Pricing, What's Included & Spending Money",
    items: [
      {
        question: "Tour Pricing",
        answer: [
          "Our tour prices are tailored to each journey and may vary depending on the number of travelers, travel dates, accommodation category, room type, activities, and itinerary.",
          "We offer a range of accommodation options, from charming riads and boutique hotels to luxury properties and premium desert camps. You can choose the level that best suits your travel style and budget.",
        ],
      },
      {
        question: "Your Trip, Your Way",
        answer: [
          "Our itineraries are fully customizable. You can adjust the accommodation level, activities, pace, destinations, and services to create a trip that is truly yours.",
          "For a personalized quote, simply click \u201cEnquire Now\u201d and tell us what you're looking for.",
        ],
      },
      {
        question: "What's included in the price?",
        answer: [
          "Our Morocco private tours include accommodation, private transportation, daily breakfast, and selected activities, depending on the itinerary. Selected tours also include airport transfers and additional meals.",
          "You'll travel with a professional multilingual driver-guide throughout your journey, along with licensed local knowledgeable tour guides when needed at major historical and cultural sites.",
          "Every tour is carefully designed to provide a comfortable, seamless, and memorable Morocco experience. Note: the specific inclusions listed on each tour's itinerary override these general inclusions where they differ.",
        ],
      },
      {
        question: "What's not included?",
        answer: [
          "Unless specifically stated in your itinerary, the following are generally not included:",
          "International flights to or from Morocco; travel insurance; visa fees, where applicable; meals and drinks not mentioned in the itinerary; personal expenses and shopping; optional activities or experiences not listed on the itinerary.",
          "Your personalized itinerary will clearly show what is included and excluded from your specific tour.",
        ],
      },
      {
        question: "How much spending money will I need?",
        answer: [
          "Most of your major travel expenses are already covered, including accommodation, private transportation, city tours, and selected meals, depending on your itinerary.",
          "You will mainly need spending money for: additional meals and drinks, shopping and souvenirs, personal expenses, optional activities, tips, and other expenses not included in your itinerary.",
          "The amount you need will depend on your travel style and the experiences you choose. We can provide a more detailed estimate based on your itinerary.",
        ],
      },
    ],
  },
  {
    id: "customization-accommodation",
    title: "2. Customization & Accommodation",
    items: [
      {
        question: "Can I customize this tour?",
        answer: [
          "Yes. Our private Morocco tours can be customized to suit your interests, travel style, pace, accommodation preferences, and budget.",
          "You can discuss changes to the itinerary, activities, number of nights, accommodation level, or destinations with our team before booking. We will work with you to create a personalized Morocco experience that suits your needs.",
        ],
      },
      {
        question: "Can I change the accommodation level?",
        answer: [
          "Yes. Depending on availability, we can adjust the accommodation level to suit your preferences and budget while maintaining comfort, cleanliness, and a good standard of service.",
          "Please let us know your preferred accommodation level when planning your tour, and we will recommend suitable options.",
        ],
      },
    ],
  },
  {
    id: "bookings-payments",
    title: "3. Bookings & Payments",
    items: [
      {
        question: "How to Book?",
        answer: [
          "Booking your trip is simple. Choose one of our tours or contact us to create a tailor-made itinerary. Once your itinerary and price are confirmed, we will send you a secure booking link to complete your reservation.",
        ],
      },
      {
        question: "How to Pay?",
        answer: [
          "A 25% deposit is required to confirm your reservation and secure your accommodation. Payments can be arranged securely with our team, including credit card invoices, bank transfer, and other available online payment methods.",
          "The remaining balance is due 30 days before departure and can be paid through the same secure payment arrangements.",
          "Share the Cost: Traveling with family or friends? Separate invoices can be issued on request so each traveler can pay their share. Please confirm the available payment options, currencies, and split-payment arrangements with our team when booking.",
        ],
      },
      {
        question: "What if I book within 30 days of departure?",
        answer: [
          "For bookings made within 30 days of departure, full payment is required at the time of booking.",
        ],
      },
      {
        question: "What is your cancellation policy?",
        answer: [
          "Our cancellation policy depends on how far in advance the cancellation is made and the terms of your specific booking. For the applicable cancellation and refund terms, please review our full Terms & Conditions.",
        ],
      },
    ],
  },
  {
    id: "transportation-vehicles",
    title: "4. Transportation & Vehicles",
    items: [
      {
        question: "What type of vehicle will we travel in?",
        answer: [
          "Your tour includes private transportation in a comfortable, air-conditioned vehicle appropriate for the size of your group and itinerary.",
          "Depending on the number of travelers and the route, we may use a private car, SUV, Mercedes van, 4x4, or Mercedes Sprinter for larger groups.",
          "All vehicles are selected to provide a comfortable journey throughout your Morocco tour.",
        ],
      },
    ],
  },
  {
    id: "airport-transfer",
    title: "5. Your Airport Transfer",
    items: [
      {
        question: "Do you provide airport transfers?",
        answer: [
          "Yes. Our private tours typically include airport transfers, including arrival and departure transfers, when specified in your tour itinerary.",
          "Once you have booked your flights, simply send us your flight details, and we will arrange your airport pickup and drop-off accordingly.",
        ],
      },
      {
        question: "Can you arrange pre- or post-tour accommodation?",
        answer: [
          "Yes. If you would like to arrive in Morocco earlier or stay longer after your tour, we can arrange pre- and post-tour accommodation as part of your personalized travel arrangements.",
        ],
      },
      {
        question: "How do we meet at the airport?",
        answer: [
          "Upon arrival, our team will welcome you at the airport, holding a Morocco Flawless Travel sign with our company name or your full name, and assist you with your private transfer to the hotel.",
          "For smooth communication throughout your trip, we recommend having WhatsApp installed and activated on your phone before arrival.",
        ],
      },
    ],
  },
  {
    id: "flights",
    title: "6. Flights",
    items: [
      {
        question: "Are flights included in the tour price?",
        answer: [
          "No. International flights to and from Morocco are not included in the tour price and must be booked separately.",
          "We can, however, help you plan your arrival and departure around your tour itinerary.",
        ],
      },
    ],
  },
  {
    id: "travel-insurance",
    title: "7. Travel Insurance",
    items: [
      {
        question: "Is travel insurance compulsory?",
        answer: [
          "We strongly recommend comprehensive travel insurance for all travelers, including coverage for medical expenses, trip cancellation, delays, lost luggage, and other unexpected situations.",
          "If travel insurance is required under the terms of your booking or for your nationality or destination, you are responsible for obtaining the appropriate coverage before travel.",
        ],
      },
    ],
  },
  {
    id: "visas",
    title: "8. Visas",
    items: [
      {
        question: "Do I need a visa to visit Morocco?",
        answer: [
          "Visa requirements depend on your nationality and country of residence. It is your responsibility to check the latest visa and entry requirements before traveling to Morocco.",
          "We strongly recommend checking the official website of the Moroccan embassy or consulate in your country well in advance, as requirements can change.",
        ],
      },
      {
        question: "Can Morocco Flawless Travel arrange my visa?",
        answer: [
          "We cannot apply for a visa on your behalf. However, we can provide general guidance about the documents and information you may need.",
          "For the most accurate and up-to-date information, please contact the relevant Moroccan embassy or consulate.",
        ],
      },
    ],
  },
  {
    id: "packing-luggage",
    title: "9. Packing & Luggage",
    items: [
      {
        question: "Should I bring a backpack or a suitcase?",
        answer: [
          "Either is perfectly fine. You can travel comfortably with a suitcase, backpack, or holdall-style bag.",
          "A smaller or soft-sided bag can be more convenient when moving between destinations, especially during desert and mountain journeys. However, a regular suitcase is absolutely fine, and many of our travelers bring one.",
          "We recommend packing according to the season and including comfortable shoes, lightweight clothing, and a warm layer for cooler evenings.",
        ],
      },
    ],
  },
  {
    id: "solo-couples-groups",
    title: "10. Solo Travelers, Couples & Private Groups",
    items: [
      {
        question: "Can I travel solo?",
        answer: [
          "Absolutely. We offer private tours for solo travelers, couples, families, friends, and private groups.",
          "Our tours are personalized around your interests, preferred travel style, and budget. Solo travelers enjoy the same private, comfortable experience with dedicated transportation and a professional driver-guide.",
        ],
      },
      {
        question: "Do you organize private group tours?",
        answer: [
          "Yes. We also specialize in private group Morocco tours for families, friends, corporate groups, and other private groups. Whether you are traveling with a small group or a larger party, we can arrange the right vehicles, accommodations, guides, activities, and itinerary to make the trip comfortable and enjoyable for everyone.",
          "Every private group tour is tailored to the group's size, interests, travel style, and budget.",
        ],
      },
    ],
  },
  {
    id: "medical-dietary",
    title: "11. Special Medical & Dietary Requirements",
    items: [
      {
        question: "Can you accommodate special dietary requirements?",
        answer: [
          "Yes. Please let us know about any dietary requirements, food allergies, or preferences when booking your tour.",
          "We will communicate your requirements to the hotels, riads, restaurants, and camps included in your itinerary and do our best to accommodate your needs.",
        ],
      },
      {
        question: "What if I have a medical condition or special requirements?",
        answer: [
          "Please inform us of any important requirements before your trip so we can plan accordingly. This may include mobility considerations, medical requirements, dietary restrictions, or other special needs.",
          "Our goal is to make your trip as comfortable, safe, and stress-free as possible.",
        ],
      },
    ],
  },
];
