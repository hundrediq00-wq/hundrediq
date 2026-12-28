import type { StaticImageData } from "next/image";
import attendance from "@/assets/eshtraky/attendance.webp";
import clubs from "@/assets/eshtraky/clubs.webp";
import home from "@/assets/eshtraky/home.webp";
import offers from "@/assets/eshtraky/offers.webp";
import profile from "@/assets/eshtraky/profile.webp";
import receipt from "@/assets/eshtraky/receipt.webp";
import subscriptions from "@/assets/eshtraky/subscriptions.webp";
import mohamed from "@/assets/founders/mohamed.webp";
import youssef from "@/assets/founders/youssef.webp";
import sufraAds from "@/assets/sufra/ads.webp";
import sufraDish from "@/assets/sufra/dish.webp";
import sufraGrills from "@/assets/sufra/grills.webp";
import sufraMenu from "@/assets/sufra/menu.webp";
import sufraOrder from "@/assets/sufra/order.webp";
import sufraOrders from "@/assets/sufra/orders.webp";

/* Every word, link, person and project on the site. */

export type ShapeKind = "0" | "1" | "100" | "IQ";

type TextBlock = { title: string; text: string };
type Link = { label: string; href: `/#${string}` };
export type Step = TextBlock & { shape: ShapeKind };
type Screen = TextBlock & { image: StaticImageData; alt: string };
type Founder = {
  name: string;
  role: string;
  /** A square photo, shown inside the ring. */
  photo?: StaticImageData;
};

/** An app of ours, with a section of its own. */
export type Product = {
  id: "eshtraky" | "sufra";
  name: string;
  text: string;
  madeBy: string;
  screens: Screen[];
  /** Screens that only join the last picture of the section. */
  crowd: [StaticImageData, ...StaticImageData[]];
  /** The screen that the ring climbs past, as if to scan it. */
  scanned: number;
};

type SiteContent = {
  name: string;
  line: string;
  place: string;
  /** Not confirmed as active yet. Check before launch. */
  email: string;
  /** Country code and number, digits only. Without it the button is not shown. */
  whatsapp?: string;
  /** Our own pages elsewhere. Search engines use them to recognise the company. */
  profiles: { label: string; href: string }[];
  meta: { title: string; description: string };
  nav: Link[];
  hero: { text: string };
  about: TextBlock;
  services: { title: string; items: (TextBlock & { path: string; more: string })[]; steps: Step[] };
  eshtraky: Product;
  sufra: Product;
  making: { title: string; facts: { term: string; detail: string }[]; note: string };
  people: { title: string; company: TextBlock; founders: Founder[] };
  contact: TextBlock;
};

/** Hidden until the app launches. Set to true to bring back its sections and nav link. */
export const showEshtraky: boolean = false;

/** Hidden until we decide to show it. Set to true to bring in its section and nav link. */
export const showSufra: boolean = false;

export const site: SiteContent = {
  name: "HundredIQ",
  line: "A hundred steps ahead.",
  place: "Cairo",
  email: "hello@hundrediq.com",
  whatsapp: "201100543866",
  profiles: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/hundrediq/" }],
  meta: {
    title: "HundredIQ. A hundred steps ahead.",
    description: "HundredIQ is a company in Cairo. We build apps and run AI marketing.",
  },
  nav: [
    { label: "What we do", href: "/#what-we-do" },
    ...(showEshtraky ? [{ label: "Eshtraky", href: "/#eshtraky" } as const] : []),
    ...(showSufra ? [{ label: "Sufra", href: "/#sufra" } as const] : []),
    { label: "People", href: "/#people" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    text: "We’re HundredIQ, a company in Cairo. We build apps and run AI marketing.",
  },
  about: {
    title: "Turn a zero on its side and you get a one.",
    text: "That’s the whole idea behind HundredIQ. We take things that are still nothing and keep turning them until they work.",
  },
  services: {
    title: "We make it, then we make it known.",
    items: [
      {
        title: "Apps",
        text: "We design them, build them and run them: the phone, the web and the server behind.",
        path: "/apps",
        more: "More about apps",
      },
      {
        title: "AI marketing",
        text: "Campaigns planned, made and measured with AI, from the first idea to the report.",
        path: "/ai-marketing",
        more: "More about AI marketing",
      },
    ],
    steps: [
      {
        shape: "0",
        title: "Start at zero",
        text: "We find a problem people really have, and make sure it’s worth solving.",
      },
      {
        shape: "1",
        title: "Make one thing work",
        text: "One job, done properly, in front of a few people first.",
      },
      {
        shape: "100",
        title: "Take it to everyone",
        text: "The small version grows into the full one, and marketing joins in.",
      },
      {
        shape: "IQ",
        title: "Let it learn",
        text: "AI goes in where it saves people time. What we learn shapes the next version.",
      },
    ],
  },
  eshtraky: {
    id: "eshtraky",
    name: "Eshtraky",
    text: "Our first app. One place to find, book and follow kids’ sports in Egypt.",
    madeBy: "Made by",
    screens: [
      {
        title: "Find the right sport nearby",
        text: "Search by offer or activity, or start with what is near you.",
        image: home,
        alt: "Eshtraky home screen in Arabic, with search, sports and featured offers.",
      },
      {
        title: "Follow every subscription",
        text: "How many sessions are left, how many days, and when the next ones are.",
        image: subscriptions,
        alt: "Eshtraky subscriptions in Arabic, showing sessions and days left for each one.",
      },
      {
        title: "Show the code at the door",
        text: "The coach scans it and one session comes off the balance.",
        image: attendance,
        alt: "Eshtraky attendance code in Arabic, with nine sessions left.",
      },
    ],
    crowd: [offers, clubs, receipt, profile],
    scanned: 2,
  },
  sufra: {
    id: "sufra",
    name: "Sufra",
    text: "In the making. A menu that takes the order, then tells the restaurant which ad brought it.",
    madeBy: "Made by",
    screens: [
      {
        title: "Scan the table, see the menu",
        text: "Nothing to install. When a price changes or a dish runs out, the menu changes too.",
        image: sufraMenu,
        alt: "Sufra menu in Arabic, with today’s dish, categories and prices.",
      },
      {
        title: "The order writes itself",
        text: "Sizes, extras and the address go to the restaurant’s WhatsApp in one clear message.",
        image: sufraOrder,
        alt: "Sufra order in Arabic, with three dishes, delivery, the total and a WhatsApp button.",
      },
      {
        title: "Know which ad paid off",
        text: "Every ad has its own link, so the owner sees the orders it brought and what each one cost.",
        image: sufraAds,
        alt: "Sufra ads report in Arabic with sample numbers, comparing orders from two ads.",
      },
    ],
    crowd: [sufraMenu, sufraDish, sufraGrills, sufraOrders],
    scanned: 0,
  },
  making: {
    title: "How Eshtraky was made",
    facts: [
      {
        term: "The problem",
        detail: "Too many calls just to compare, book and pay for a kids’ academy.",
      },
      {
        term: "What we made",
        detail:
          "An Arabic-first app: search, booking, and a code at the door that counts every session.",
      },
      {
        term: "What’s inside",
        detail:
          "Flutter on the phone, Laravel and PostgreSQL behind it. The AI assistant is kept away from customer data.",
      },
      {
        term: "Where it is",
        detail: "Built. We’re signing up academies in New Cairo before launch.",
      },
    ],
    note: "Screens are from the app. The academies, names, prices and ratings are samples.",
  },
  people: {
    title: "One company, two founders.",
    company: { title: "HundredIQ", text: "One roof for every app we make." },
    founders: [
      {
        name: "Mohamed Sherif",
        role: "Co-founder and CEO",
        photo: mohamed,
      },
      {
        name: "Youssef Adel",
        role: "Co-founder and CTO",
        photo: youssef,
      },
    ],
  },
  contact: {
    title: "Still at zero? Good place to start.",
    text: "Tell us what it should do. We’ll tell you how we’d make it.",
  },
};
