import type { StaticImageData } from "next/image";
import attendance from "@/assets/eshtraky/attendance.webp";
import clubs from "@/assets/eshtraky/clubs.webp";
import home from "@/assets/eshtraky/home.webp";
import offer from "@/assets/eshtraky/offer.webp";
import offers from "@/assets/eshtraky/offers.webp";
import profile from "@/assets/eshtraky/profile.webp";
import receipt from "@/assets/eshtraky/receipt.webp";
import start from "@/assets/eshtraky/start.webp";
import subscriptions from "@/assets/eshtraky/subscriptions.webp";

/* Every word, link, person and project on the site. */

export type ShapeKind = "0" | "1" | "100" | "IQ";

type TextBlock = { title: string; text: string };
type Link = { label: string; href: `#${string}` };
type Step = TextBlock & { shape: ShapeKind };
type Screen = TextBlock & { image: StaticImageData; alt: string };
type Project = TextBlock & {
  status: "Demo" | "In development";
  /** Add a link and the project name becomes clickable. */
  href?: string;
};
type Founder = {
  name: string;
  role: string;
  text: string;
  /** Add an imported photo and it takes the place of the ring. */
  photo?: StaticImageData;
};

type SiteContent = {
  name: string;
  line: string;
  place: string;
  /** Not confirmed as active yet. Check before launch. */
  email: string;
  meta: { title: string; description: string };
  nav: Link[];
  hero: { text: string };
  about: TextBlock;
  services: { title: string; items: TextBlock[]; steps: Step[] };
  eshtraky: {
    name: string;
    text: string;
    madeBy: string;
    screens: Screen[];
    /** Screens that only join the last picture of the section. */
    crowd: [StaticImageData, ...StaticImageData[]];
  };
  making: { title: string; facts: { term: string; detail: string }[]; note: string };
  work: { title: string; projects: Project[] };
  people: { title: string; company: TextBlock; founders: Founder[] };
  contact: TextBlock;
};

export const site: SiteContent = {
  name: "HundredIQ",
  line: "A hundred steps ahead.",
  place: "Cairo",
  email: "hello@hundrediq.com",
  meta: {
    title: "HundredIQ. A hundred steps ahead.",
    description: "HundredIQ is a company in Cairo. We build apps and run AI marketing.",
  },
  nav: [
    { label: "What we do", href: "#what-we-do" },
    { label: "Eshtraky", href: "#eshtraky" },
    { label: "People", href: "#people" },
    { label: "Contact", href: "#contact" },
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
      },
      {
        title: "AI marketing",
        text: "Campaigns planned, made and measured with AI, from the first idea to the report.",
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
    name: "Eshtraky",
    text: "Our first app. One place to find, book and follow kids’ sports in Egypt.",
    madeBy: "Made by",
    screens: [
      {
        title: "Not sure where to start?",
        text: "Compare academies and offers in one place, by age, budget and area.",
        image: start,
        alt: "Eshtraky welcome screen in Arabic, with the whistle logo and four sports around it.",
      },
      {
        title: "Find the right sport nearby",
        text: "Search by offer or activity, or start with what is near you.",
        image: home,
        alt: "Eshtraky home screen in Arabic, with search, sports and featured offers.",
      },
      {
        title: "See it all before you join",
        text: "The age group, the price and the number of sessions, on one page.",
        image: offer,
        alt: "Eshtraky offer in Arabic: junior swimming, ages 5 to 14, eight sessions, with its price.",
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
        term: "Who runs it",
        detail:
          "Mohamed has the academies, the money and daily operations. Youssef has the app, the servers and security.",
      },
      {
        term: "Where it is",
        detail: "Built. We’re signing up academies in New Cairo before launch.",
      },
    ],
    note: "Screens are from the app. The academies, names, prices and ratings are samples.",
  },
  work: {
    title: "Other work",
    projects: [
      {
        title: "Sentinel",
        status: "In development",
        text: "A security agent that studies a network for 14 days, then spots attacks and answers them.",
      },
      {
        title: "Sufra",
        status: "Demo",
        text: "A restaurant menu behind a QR code. Guests order, the restaurant gets it on WhatsApp.",
      },
      {
        title: "Maison Ember",
        status: "Demo",
        text: "An online store for hand-poured candles.",
      },
      {
        title: "Atlas Console",
        status: "Demo",
        text: "One dashboard for a retail chain: orders, stock, customers and staff.",
      },
    ],
  },
  people: {
    title: "One company, two founders.",
    company: { title: "HundredIQ", text: "One roof for every app we make." },
    founders: [
      {
        name: "Mohamed Sherif",
        role: "Co-founder and CEO",
        text: "Runs the plan, the money, the contracts and the partners. Managed real-estate sales before this.",
      },
      {
        name: "Youssef Adel",
        role: "Co-founder and CTO",
        text: "Runs design, code, servers and security. A full-stack developer since 2020.",
      },
    ],
  },
  contact: {
    title: "Still at zero? Good place to start.",
    text: "Tell us what it should do. We’ll tell you how we’d make it.",
  },
};
