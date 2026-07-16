import type { RestaurantConfig } from "../types";
import { restaurantImage } from "../assets";

/**
 * Restaurant Kit Starter — site configuration
 *
 * EDIT THIS FILE to customize your restaurant website.
 * Same fields as Pro — see docs/02-customization.md
 */
export const restaurantConfig = {
  settings: {
    animationLevel: "premium",
  },
  branding: {
    footerKicker: "Until your next visit",
    footerSignOff: "We look forward to seeing you.",
    heroPrimaryCta: "Contact us",
    heroSecondaryCta: "View menu",
    heroDiscoverLabel: "Discover",
    contactCta: "Contact us",
  },
  restaurantName: "Trattoria Luce",
  cuisine: "Italian",
  address: {
    street: "412 North Halsted Street",
    city: "Chicago",
    state: "IL",
    zip: "60642",
  },
  phone: "(312) 555-0198",
  email: "reservations@trattorialuce.com",
  openingHours: {
    Monday: "Closed",
    Tuesday: "5:00 PM – 10:00 PM",
    Wednesday: "5:00 PM – 10:00 PM",
    Thursday: "5:00 PM – 10:00 PM",
    Friday: "5:00 PM – 11:00 PM",
    Saturday: "4:00 PM – 11:00 PM",
    Sunday: "4:00 PM – 9:00 PM",
  },
  menuCategories: [
    {
      id: "antipasti",
      name: "Antipasti",
      description: "Small plates to begin your evening.",
      items: [
        {
          id: "burrata",
          name: "Burrata & Heirloom Tomatoes",
          description: "Creamy burrata, basil oil, aged balsamic.",
          price: "$16",
          image: restaurantImage("dishes/dish-4.jpg"),
        },
        {
          id: "carpaccio",
          name: "Beef Carpaccio",
          description: "Arugula, capers, Parmigiano-Reggiano.",
          price: "$18",
          image: restaurantImage("dishes/dish-5.jpg"),
        },
      ],
    },
    {
      id: "primi",
      name: "Primi",
      description: "Handmade pasta and risotto.",
      items: [
        {
          id: "risotto",
          name: "Mushroom Risotto",
          description: "Wild mushrooms, thyme, Pecorino.",
          price: "$26",
          image: restaurantImage("dishes/dish-2.jpg"),
        },
        {
          id: "cacio",
          name: "Cacio e Pepe",
          description: "Tonarelli, Pecorino Romano, black pepper.",
          price: "$24",
          image: restaurantImage("dishes/dish-3.jpg"),
        },
      ],
    },
    {
      id: "secondi",
      name: "Secondi",
      description: "Main courses from the wood-fired grill.",
      items: [
        {
          id: "osso-buco",
          name: "Osso Buco",
          description: "Braised veal shank, gremolata, saffron risotto.",
          price: "$42",
          image: restaurantImage("dishes/dish-1.jpg"),
        },
        {
          id: "branzino",
          name: "Grilled Branzino",
          description: "Lemon, capers, roasted fennel.",
          price: "$38",
          image: restaurantImage("dishes/dish-2.jpg"),
        },
      ],
    },
    {
      id: "dolci",
      name: "Dolci",
      description: "House-made desserts.",
      items: [
        {
          id: "tiramisu",
          name: "Tiramisu",
          description: "Espresso-soaked ladyfingers, mascarpone.",
          price: "$12",
          image: restaurantImage("dishes/dish-5.jpg"),
        },
        {
          id: "gelato",
          name: "Seasonal Gelato",
          description: "Two scoops — ask your server.",
          price: "$9",
          image: restaurantImage("dishes/dish-3.jpg"),
        },
      ],
    },
  ],
  featuredDishes: [
    {
      id: "dish-1",
      name: "Osso Buco alla Milanese",
      description: "Slow-braised veal shank finished with bright gremolata.",
      image: restaurantImage("dishes/dish-1.jpg"),
      price: "$42",
      category: "Secondi",
    },
    {
      id: "dish-2",
      name: "Wild Mushroom Risotto",
      description: "Arborio rice with porcini, shiitake, and aged Pecorino.",
      image: restaurantImage("dishes/dish-2.jpg"),
      price: "$26",
      category: "Primi",
    },
    {
      id: "dish-3",
      name: "Pasta Carbonara",
      description: "Arborio rice with porcini, shiitake, and aged Pecorino.",
      image: restaurantImage("dishes/dish-3.jpg"),
      price: "$18",
      category: "Primi",
    },
    {
      id: "dish-4",
      name: "Burrata & Heirloom Tomatoes",
      description: "Summer burrata with basil oil and 25-year balsamic.",
      image: restaurantImage("dishes/dish-4.jpg"),
      price: "$16",
      category: "Antipasti",
    },
    {
      id: "dish-5",
      name: "Classic Tiramisu",
      description:
        "Our signature dessert — light, creamy, and espresso-forward.",
      image: restaurantImage("dishes/dish-5.jpg"),
      price: "$12",
      category: "Dolci",
    },
    {
      id: "dish-6",
      name: "Grilled Branzino",
      description:
        "Whole Mediterranean sea bass with lemon, capers, and fennel.",
      image: restaurantImage("dishes/dish-6.jpg"),
      price: "$38",
      category: "Secondi",
    },
    {
      id: "dish-7",
      name: "Beef Carpaccio",
      description: "Thinly sliced beef, arugula, capers, and aged Parmigiano.",
      image: restaurantImage("dishes/dish-7.jpg"),
      price: "$18",
      category: "Antipasti",
    },
    {
      id: "dish-8",
      name: "Tagliatelle al Ragù",
      description:
        "Silky egg pasta with slow-simmered Bolognese and Parmigiano.",
      image: restaurantImage("dishes/dish-10.jpg"),
      price: "$28",
      category: "Primi",
    },
    {
      id: "dish-9",
      name: "Vanilla Bean Panna Cotta",
      description: "Creamy set custard with macerated berries and mint.",
      image: restaurantImage("dishes/dish-9.jpg"),
      price: "$11",
      category: "Dolci",
    },
  ],
  reservationEnabled: false,
  galleryImages: [
    {
      id: "gallery-salon",
      url: restaurantImage("gallery/gal-1.jpg"),
      alt: "Grand dining salon with sculptural columns and warm ambient light",
      caption: "The Grand Salon",
      description:
        "Sculptural columns, candlelit tables, and an airy pavilion built for long evenings.",
    },
    {
      id: "gallery-communal",
      url: restaurantImage("gallery/gal-2.jpg"),
      alt: "Long communal wood tables set for a shared dinner service",
      caption: "Communal Tables",
      description:
        "Generous wood tables for celebrations, family-style suppers, and Sunday gatherings.",
    },
    {
      id: "gallery-bar",
      url: restaurantImage("gallery/gal-3.jpg"),
      alt: "Botanical garden bar with stone walls, timber shelving, and greenery",
      caption: "The Garden Bar",
      description:
        "A leafy nook of stone, timber shelving, and natural wines by the glass.",
    },
    {
      id: "gallery-pass",
      url: restaurantImage("gallery/gal-4.jpg"),
      alt: "Kitchen pass with stacked plates and warm pendant lighting",
      caption: "The Pass",
      description:
        "Where every plate is finished — wood, steel, and the hum of service.",
    },
  ],
  tagline: "Modern Italian in the West Loop",
  description:
    "A neighborhood trattoria celebrating seasonal Italian cooking, natural wines, and the kind of hospitality that turns first visits into traditions. From handmade pasta and wood-fired secondi to a cellar of Italian labels, every plate is rooted in simplicity and care. Whether it is a weeknight dinner or a long celebration, we save the same warmth for every table.",
  heroImage: restaurantImage("hero.jpg"),
  mapUrl:
    "https://maps.google.com/?q=412+North+Halsted+Street+Chicago+IL+60642",
  social: {
    instagram: "https://instagram.com/trattorialuce",
    facebook: "https://facebook.com/trattorialuce",
    yelp: "https://yelp.com/biz/trattoria-luce-chicago",
    whatsapp: "13125550198",
  },
  about: {
    headline: "A table set with intention",
    story:
      "Trattoria Luce opened in 2018 with a simple promise: cook the way Nonna taught us — with patience, fire, and ingredients that speak for themselves. What began as a twelve-seat pasta bar has grown into a West Loop salon where handmade tonarelli, wood-fired secondi, and a cellar of Italian labels share the same table. We source from Midwest farms and trusted importers, change the menu with the seasons, and treat every guest — whether it is a Tuesday supper or a milestone celebration — with the same unhurried warmth.",
    heritage: {
      founded: "2018",
      chef: "Marco Bellini",
      quote:
        "Simplicity is the hardest recipe. We let the ingredients lead and the room do the rest.",
    },
    values: [
      {
        title: "Seasonal sourcing",
        description:
          "Menus shift with the market — wild mushrooms in autumn, heirloom tomatoes in summer, and pasta rolled fresh every service.",
      },
      {
        title: "Natural wines",
        description:
          "A curated list of Italian and natural labels, poured by the glass at the garden bar or paired tableside.",
      },
      {
        title: "Neighborhood hospitality",
        description:
          "Unhurried service, remembered preferences, and a room that feels like yours from the first visit.",
      },
    ],
    image: {
      url: restaurantImage("gallery/wine-cellar.jpg"),
      alt: "Stone wine cellar with timber racks and warm candlelight",
      caption: "The Cellar",
    },
    pullQuote: {
      quote:
        "Impeccable service without stiffness — knowledgeable staff, warm room, and pasta that tastes like Nonna made it.",
      author: "Antonio Vega",
    },
  },
  reservation: {
    method: "whatsapp",
    largePartyThreshold: 8,
    slotIntervalMinutes: 30,
    lastSeatingMinutesBeforeClose: 60,
    whatsappIntro:
      "Hello! I'd like to reserve a table at Trattoria Luce.",
  },
  testimonials: [
    {
      id: "testimonial-1",
      quote:
        "The osso buco is the best I have had outside of Milan. Warm service, beautiful room, and a wine list that keeps us coming back.",
      author: "Elena Rossi",
      role: "Regular guest",
      rating: 5,
    },
    {
      id: "testimonial-2",
      quote:
        "We hosted our anniversary dinner here and the team made it effortless — custom menu, perfect pacing, and genuine care.",
      author: "Marcus & Priya Shah",
      role: "Anniversary celebration",
      rating: 5,
    },
    {
      id: "testimonial-3",
      quote:
        "The patio in summer is magical. Burrata, a glass of Barbera, and the city humming around you — exactly what Chicago needed.",
      author: "James O'Brien",
      role: "Food writer",
      rating: 5,
    },
    {
      id: "testimonial-4",
      quote:
        "From the burrata to the tiramisu, every course felt considered. The team remembered our wine preference on our second visit.",
      author: "Sofia Marchetti",
      role: "Wine club member",
      rating: 5,
    },
    {
      id: "testimonial-5",
      quote:
        "We booked the communal table for a birthday — flawless pacing, generous portions, and a surprise dessert with a candle.",
      author: "Daniel & Kim Nguyen",
      role: "Birthday dinner",
      rating: 5,
    },
    {
      id: "testimonial-6",
      quote:
        "The garden bar is my favorite pre-dinner stop. Natural wines, small bites, and a room that feels like a hidden courtyard.",
      author: "Rachel Whitmore",
      role: "Neighborhood regular",
      rating: 5,
    },
    {
      id: "testimonial-7",
      quote:
        "Impeccable service without stiffness — knowledgeable staff, warm room, and pasta that tastes like Nonna made it.",
      author: "Antonio Vega",
      role: "Chef & guest",
      rating: 5,
    },
  ],
} satisfies RestaurantConfig & {
  settings: NonNullable<RestaurantConfig["settings"]>;
};
