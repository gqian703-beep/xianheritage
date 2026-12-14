export const articleCategories = [
  {
    number: '01',
    name: 'Attractions & Sightseeing',
    slug: 'attractions-sightseeing',
    description: "Practical guides to Xi'an's major landmarks, museums, archaeological sites and sightseeing experiences.",
    intro: "Explore the Terracotta Army, the ancient City Wall, museums and other essential sights in and around Xi'an. This category brings together visitor information and practical attraction guides.",
    pillarLinks: [
      { title: 'Terracotta Army Guide', url: '/terracotta-army-guide/' },
      { title: "Xi'an City Wall Guide", url: '/xian-city-wall-guide/' },
    ],
  },
  {
    number: '02',
    name: 'History & Heritage',
    slug: 'history-heritage',
    description: "The dynasties, archaeology, architecture and cultural heritage that shaped Xi'an.",
    intro: "Understand the historical layers behind Xi'an's monuments, archaeological discoveries, city layout and cultural traditions.",
    pillarLinks: [{ title: 'Terracotta Army Guide', url: '/terracotta-army-guide/' }],
  },
  {
    number: '03',
    name: 'Itineraries & Trip Planning',
    slug: 'itineraries-trip-planning',
    description: 'Day-by-day routes, trip lengths, sightseeing priorities and practical planning decisions.',
    intro: "Build a realistic Xi'an itinerary around your available time, interests, travel pace and the distances between major attractions.",
    pillarLinks: [
      { title: "Xi'an Itinerary", url: '/xian-itinerary/' },
      { title: 'Plan Your Trip', url: '/plan-your-trip/' },
    ],
  },
  {
    number: '04',
    name: 'Transportation',
    slug: 'transportation',
    description: 'Airport transfers, railway stations, metro services, taxis and getting around Xi’an.',
    intro: "Find practical information about arriving in Xi'an and traveling between the city center, railway stations and major attractions.",
    pillarLinks: [{ title: "Xi'an Transport Guide", url: '/xian-transport-guide/' }],
  },
  {
    number: '05',
    name: 'Accommodation',
    slug: 'accommodation',
    description: 'Hotel areas, neighborhood comparisons and choosing a convenient place to stay.',
    intro: "Compare the main areas to stay in Xi'an and consider access to transport, historic attractions, restaurants and evening activities.",
    pillarLinks: [{ title: 'Where to Stay in Xi’an', url: '/where-to-stay-in-xian/' }],
  },
  {
    number: '06',
    name: 'Seasonal Travel',
    slug: 'seasonal-travel',
    description: 'Seasonal weather, the best time to visit, monthly conditions and travel considerations.',
    intro: "Compare Xi'an's seasons and understand how temperature, daylight, visitor patterns and weather affect sightseeing plans.",
    pillarLinks: [{ title: 'Best Time to Visit Xi’an', url: '/best-time-to-visit-xian/' }],
  },
  {
    number: '07',
    name: 'Food & Local Culture',
    slug: 'food-local-culture',
    description: "Local dishes, food streets, neighborhood life, customs and cultural experiences in Xi'an.",
    intro: "Discover the food traditions and everyday cultural experiences that give Xi'an its distinctive character.",
    pillarLinks: [{ title: "Xi'an Food Tours", url: '/food-tours/' }],
  },
  {
    number: '08',
    name: 'Practical Travel Tips',
    slug: 'practical-travel-tips',
    description: 'Tickets, reservations, payments, connectivity, visitor rules and frequently asked questions.',
    intro: "Prepare for the practical details of visiting Xi'an, including tickets, reservations, payments, connectivity and common travel questions.",
    pillarLinks: [{ title: "Xi'an Travel Tips & FAQ", url: '/xian-travel-tips/' }],
  },
] as const;

export const articleCategoryBySlug = Object.fromEntries(
  articleCategories.map((category) => [category.slug, category])
) as Record<(typeof articleCategories)[number]['slug'], (typeof articleCategories)[number]>;

export const legacyArticleCategoryRedirects: Record<string, string> = {
  'terracotta-army': '/travel-guide/categories/attractions-sightseeing/',
  'travel-planning': '/travel-guide/categories/itineraries-trip-planning/',
  'seasonal-travel': '/travel-guide/categories/seasonal-travel/',
  'food-and-culture': '/travel-guide/categories/food-local-culture/',
  'food-culture': '/travel-guide/categories/food-local-culture/',
  'travel-tips': '/travel-guide/categories/practical-travel-tips/',
};
