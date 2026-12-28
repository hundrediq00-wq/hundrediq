import type { ShapeKind, Step } from "./site";

export type ServicePage = {
  path: `/${string}`;
  shape: ShapeKind;
  meta: { title: string; description: string };
  title: string;
  text: string;
  parts: { title: string; items: { term: string; detail: string }[] };
  process: { title: string; steps: Step[] };
  next: { label: string; path: `/${string}` };
};

export const apps: ServicePage = {
  path: "/apps",
  shape: "1",
  meta: {
    title: "App development in Cairo. HundredIQ",
    description:
      "HundredIQ designs, builds and runs apps in Cairo: the phone, the web and the server behind them.",
  },
  title: "We build apps in Cairo.",
  text: "The phone, the web and the server behind. One team designs it, builds it and keeps it running.",
  parts: {
    title: "What we do",
    items: [
      {
        term: "Design",
        detail: "Every screen, before any code. You click through it and change it while changes are cheap.",
      },
      {
        term: "Mobile apps",
        detail: "Apps for iPhone and Android, in Arabic, English or both.",
      },
      {
        term: "Web apps",
        detail: "Company websites, customer accounts, and the dashboards your team works on.",
      },
      {
        term: "Servers",
        detail: "Accounts, bookings, orders and data: the part nobody sees and everything needs.",
      },
      {
        term: "Running it",
        detail: "After launch we keep it online, fix what breaks and build the next version.",
      },
    ],
  },
  process: {
    title: "How an app gets made",
    steps: [
      { shape: "0", title: "Talk it through", text: "You tell us what it should do. We tell you what it takes." },
      { shape: "1", title: "Make one thing work", text: "The most useful part first, on a real phone, in your hands." },
      { shape: "100", title: "Build the rest", text: "Screen by screen, until it’s ready for the stores and the web." },
      { shape: "IQ", title: "Keep it learning", text: "We watch how people use it. That decides the next version." },
    ],
  },
  next: { label: "AI marketing", path: "/ai-marketing" },
};

export const aiMarketing: ServicePage = {
  path: "/ai-marketing",
  shape: "100",
  meta: {
    title: "AI marketing in Cairo. HundredIQ",
    description:
      "HundredIQ runs AI marketing in Cairo: campaigns planned, made and measured with AI, from the first idea to the report.",
  },
  title: "AI marketing, run from Cairo.",
  text: "Campaigns planned, made and measured with AI, from the first idea to the report.",
  parts: {
    title: "What we do",
    items: [
      {
        term: "Plan",
        detail: "Who you want to reach, what to tell them, and where they already spend their time.",
      },
      {
        term: "Make",
        detail: "Words, pictures and video. AI gives us many versions quickly, and we pick the ones worth showing.",
      },
      {
        term: "Run",
        detail: "The posts and the ads go out, and the budget moves towards what works.",
      },
      {
        term: "Measure",
        detail: "What was spent, what came back, and what we change next. In plain words.",
      },
    ],
  },
  process: {
    title: "How a campaign grows",
    steps: [
      { shape: "0", title: "Start with the goal", text: "More calls, more bookings or more orders. One number to move." },
      { shape: "1", title: "Try it small", text: "A few versions, a small budget, real people." },
      { shape: "100", title: "Grow what works", text: "The best version gets the budget. The others stop." },
      { shape: "IQ", title: "Let it learn", text: "Each result shapes the next campaign." },
    ],
  },
  next: { label: "Apps", path: "/apps" },
};

export const servicePages = [apps, aiMarketing];
