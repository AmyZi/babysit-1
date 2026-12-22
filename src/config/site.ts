// Single source of truth for brand, copy and pricing. Swap names and numbers here.
export const site = {
  name: "VillagePod",
  domain: "villagepod.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://villagepod.com",
  description:
    "Predictable monthly childcare and nights off, built around trusted neighborhood pods and flexible employed sitters.",
  hero: {
    badge: "Launching in Gothenburg · Expanding Globally",
    h1: "Subscription childcare built to give parents a real break.",
    sub: "Predictable, subscription-based childcare starting at 1,500 kr/mo. Whether you need a few hours to breathe or a full sleepover, we've got you covered.",
  },
  rutNote: "after 50% RUT deduction",
  plans: [
    {
      id: "pod",
      name: "Sleepover Pod",
      shortLabel: "Sleepover Pod",
      net: 1500,
      gross: 3000,
      badge: "Most Popular · Single-Parent Friendly",
      blurb:
        "Shared 2-family pod in your neighborhood. Includes ~5 hrs of flexible off-time + 2 shared sleepovers/month.",
      highlight: true,
    },
    {
      id: "solo",
      name: "Solo Flexible",
      shortLabel: "Solo 20h",
      net: 1990,
      gross: 3980,
      badge: "",
      blurb: "20 hrs/month of 1-on-1 care in your own home.",
      highlight: false,
    },
    {
      id: "plus",
      name: "Family Plus",
      shortLabel: "Family Plus 40h",
      net: 3790,
      gross: 7580,
      badge: "",
      blurb: "40 hrs/month of 1-on-1 care for busier schedules.",
      highlight: false,
    },
  ],
  pricingCaption:
    "Founding Member waitlist pricing. No card required today—final plan terms are confirmed once we match your neighborhood. Cancel anytime.",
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
      body: "1,500 kr Sleepover Pod or flexible 20h / 40h 1-on-1 plans. No surprise bills.",
    },
    {
      title: "Match With Your Local Sitter",
      body: "Consistent, vetted caregivers in your neighborhood—shared or 1-on-1.",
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
      "Neighborhood pod & flexible hour-bank model designed for high utilization efficiency",
      "Employed sitters on Personalkollen-style time-clock payroll",
      "Launching in Sweden with 50% RUT compatibility, built for global .com expansion",
    ],
  },
} as const;

export const fmt = (n: number) => n.toLocaleString("en-US");

export const planOptions = [
  ...site.plans.map((p) => ({
    value: p.id as string,
    label: `${p.shortLabel} — ${fmt(p.net)} kr/mo`,
  })),
  { value: "too_expensive", label: "Too expensive for me" },
];