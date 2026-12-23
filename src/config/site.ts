// Single source of truth for brand, copy and pricing. Swap names and numbers here.
export const site = {
  name: "VillagePod",
  domain: "villagepod.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://villagepod.com",
  description:
    "Predictable monthly childcare and nights off through alternating neighborhood pods and flexible employed sitters.",
  hero: {
    badge: "Launching in Gothenburg · Expanding Globally",
    h1: "Subscription childcare built to give parents a real break.",
    sub: "Monthly childcare from 750 kr per family after RUT with a shared Sleepover Pod. Choose individual flexible care or rotate hosting with a local family and one vetted, employed sitter.",
  },
  rutNote: "after 50% RUT deduction",
  billingNote: "Subscription-based childcare, billed automatically every month. Pause or cancel anytime before your next billing cycle.",
  pricingNote: "Prices are monthly and assume a 50% RUT deduction on eligible labor, subject to your available annual cap and tax relief. Pre-RUT labor prices include VAT.",
  plans: [
    {
      id: "pod",
      name: "Sleepover Pod",
      shortLabel: "Sleepover Pod",
      net: 1500,
      gross: 3000,
      badge: "Best Value — Split with a neighbor",
      blurb:
        "Shared 2-family pod in your neighborhood. Includes 5 hrs of flexible off-time and 2 shared sleepovers/month.",
      highlight: true,
    },
    {
      id: "solo",
      name: "Solo Flexible",
      shortLabel: "Solo Flexible",
      net: 2500,
      gross: 5000,
      badge: "",
      blurb: "Individual flexible coverage in your own home. No pod pairing required.",
      highlight: false,
    },
    {
      id: "plus",
      name: "Family Plus",
      shortLabel: "Family Plus",
      net: 4800,
      gross: 9600,
      badge: "",
      blurb: "Dedicated, higher-hour individual coverage for busy families.",
      highlight: false,
    },
  ],
  podDetails: {
    netPerFamily: 750,
    grossPerFamily: 1500,
    rotation: "Shift 1 is hosted at Family A’s home and Shift 2 at Family B’s home. Families alternate hosting and split the labor cost equally.",
    rut: "At 50% RUT on eligible labor, each family’s estimated deduction is 750 kr/month, or 9,000 kr/year, about 12% of the 75,000 kr annual combined ROT/RUT cap per person. Eligibility depends on the work, home, payment and available tax relief.",
  },
  about: {
    title: "About VillagePod",
    intro: "Monthly childcare built around trusted sitters and shared neighborhood care.",
    pillars: [
      {
        title: "Predictable Monthly Breaks",
        body: "Choose a flat monthly subscription for shared sleepovers and flexible off-time or individual coverage. Pause or cancel before your next billing cycle.",
      },
      {
        title: "Alternating Neighborhood Pods",
        body: "Two local families share one vetted sitter and rotate hosting between their homes. They split the cost equally and plan the rotation to support equal RUT deductions where eligible.",
      },
      {
        title: "Ethically Employed Sitters",
        body: "Every sitter is employed with steady hourly pay of 120–130 kr/hr active and 100 kr/hr at night, 12% vacation pay (semesterersättning), liability insurance and a supportive peer community.",
      },
    ],
  },
  pricingCaption:
    "Founding Member waitlist pricing. No card required today. Final plan terms are confirmed when we match your neighborhood.",
  sitter: {
    payMin: 120,
    payMax: 130,
    nightPay: 100,
    perks:
      "Flexible part-time hourly shifts + 12% vacation pay (semesterersättning), liability insurance & a real employment contract.",
    pitch:
      "Pick the shifts that fit your schedule—evenings, weekends, or sleepover pods. No chasing clients, no invoicing headaches.",
  },
  steps: [
    {
      title: "Pick a Monthly Plan",
      body: "The Sleepover Pod starts at 750 kr per family per month after RUT, or 1,500 kr for the pod. Solo Flexible and Family Plus offer individual monthly coverage.",
    },
    {
      title: "Match With Your Local Sitter",
      body: "For a pod, two local families match with one vetted sitter. Check-ins rotate between Family A’s home for Shift 1 and Family B’s home for Shift 2.",
    },
    {
      title: "Fair, Employed Care",
      body: "Sitters clock in digitally and earn steady hourly pay + 12% vacation pay & insurance.",
    },
  ],
  investor: {
    intro:
      "We are raising our first round. Tell us a bit about you and we will send the deck.",
    points: [
      "Risk-pooled monthly childcare subscriptions with predictable recurring revenue",
      "Alternating neighborhood pods and individual subscription tiers designed for efficient utilization",
      "Vetted, employed sitters on time-clock payroll with hourly pay and benefits",
      "Launching in Sweden with a two-home hosting rotation designed to support equal RUT allocation, subject to eligibility",
    ],
  },
} as const;

export const fmt = (n: number) => n.toLocaleString("en-US");

export const planOptions = [
  ...site.plans.map((p) => ({
    value: p.id as string,
    label: p.id === "pod"
      ? `${p.shortLabel} — ${fmt(site.podDetails.netPerFamily)} kr/mo per family`
      : `${p.shortLabel} — ${fmt(p.net)} kr/mo`,
  })),
  { value: "too_expensive", label: "Too expensive for me" },
];