const number = "7517388458";
const landmark = "Filli Bites, Kausar Baugh, Pune";
export const business = {
  name: "Cafe!n",
  tagline: "Good food. Good mood. Good times.",
  instagram: "https://www.instagram.com/cafein_07/",
  google: "https://share.google/GUHiej4EQ7xKSWj2I",
  address: "Next to " + landmark,
  phone: "+91 " + number.slice(0, 5) + " " + number.slice(5),
  telephone: "+91" + number,
  whatsapp: "https://wa.me/91" + number,
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(landmark + ", India"),
  hours: [] as string[],
  mapEmbed: undefined as string | undefined,
};
export const navigation = [
  {
    path: "/",
    title: "Home",
    description:
      "Visit Cafe!n next to Filli Bites in Kausar Baugh, Pune. Explore tea, bun maska, breakfast and Friday biryani. Order by phone or WhatsApp.",
  },
  {
    path: "/menu",
    title: "Menu",
    description:
      "View Cafe!n’s menu and prices for hot beverages, breakfast, bakery, Maggie and Friday specials in Kausar Baugh, Pune.",
  },
  {
    path: "/about",
    title: "About",
    description:
      "Discover Cafe!n, a café in Kausar Baugh, Pune serving tea, bun maska, omelettes, sandwiches and Friday specials.",
  },
  {
    path: "/gallery",
    title: "Gallery",
    description:
      "Explore the menu artwork of Cafe!n in Kausar Baugh, from chai and sandwiches to Friday biryani.",
  },
  {
    path: "/contact",
    title: "Contact",
    description:
      "Find Cafe!n next to Filli Bites in Kausar Baugh, Pune. Call or WhatsApp " +
      business.phone +
      " for orders and opening hours.",
  },
];
