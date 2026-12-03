export const courses = [
  {
    hours: "100",
    name: "Yoga Teacher Training",
    description: "A focused 9-day module in Vinyasa, Yin or Meditation. Build towards a higher certification.",
    study: "Choose Vinyasa sequencing, Yin and mindfulness, or meditation practice.",
    details: ["9 days", "Specialist module", "Flexible pathway"],
    image: "course100" as const,
    alt: "A small group learning seated yoga practice with a Trimurti teacher",
  },
  {
    hours: "200",
    name: "Yoga Teacher Training",
    description: "Hatha, Vinyasa, Yin, meditation, anatomy and teaching methodology in one immersive foundation.",
    study: "Hatha and Vinyasa, pranayama, meditation, anatomy, philosophy and teaching methodology.",
    details: ["22 days", "All-inclusive", "Yoga Alliance certified"],
    image: "course200" as const,
    alt: "Students practising yoga in Trimurti's bamboo shala",
  },
  {
    hours: "300",
    name: "Yoga Teacher Training",
    description: "Three specialised modules to refine your practice, sequencing, meditation and teaching voice.",
    study: "Advance through dedicated Vinyasa, Yin Yoga and Meditation modules.",
    details: ["3 modules", "Advanced study", "Yoga Alliance certified"],
    image: "course300" as const,
    alt: "Advanced yoga teacher training students in Bali",
  },
];

export const schedules = {
  "200": [
    { month: "May", dates: "02–23", fullDate: "02–23 May 2027", start: "2027-05-02" },
    { month: "Jun", dates: "06–27", fullDate: "06–27 June 2027", start: "2027-06-06" },
    { month: "Jul", dates: "04–25", fullDate: "04–25 July 2027", start: "2027-07-04" },
    { month: "Sep", dates: "05–26", fullDate: "05–26 September 2027", start: "2027-09-05" },
  ],
  "300": [{ month: "Aug", dates: "01–28", fullDate: "01–28 August 2027", start: "2027-08-01" }],
};

export type ScheduleType = keyof typeof schedules;

export const courseOptions = [
  "100 Hour Yoga Teacher Training",
  "200 Hour Yoga Teacher Training",
  "300 Hour Yoga Teacher Training",
];

export const monthOptions = [
  ...Object.values(schedules).flat().sort((a, b) => a.start.localeCompare(b.start)).map((session) => session.fullDate),
  "Flexible / later",
];

export const nextSession = schedules["200"][0];
