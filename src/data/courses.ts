import type { IconName } from "@/components/ui/icon-map";

export type Course = {
  slug: string;
  icon: IconName;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  covers: string[];
  features: string[];
};

// Durations, fees and batch dates are intentionally not listed here —
// add them per course once you want them on the website.
export const courses: Course[] = [
  {
    slug: "ecm-repair-course",
    icon: "board",
    name: "E.C.M. Repair Course",
    category: "Repair",
    shortDescription: "Learn to repair engine control modules at component level.",
    description:
      "A practical course on how an ECM works and how to repair it — from reading the board and finding faults to soldering, rework and bench testing.",
    covers: ["ECM hardware basics", "Multimeter & tools", "Soldering & rework", "Bench testing"],
    features: [
      "How an ECM is built and how it controls the engine",
      "Using a multimeter and other test equipment on boards",
      "Finding failed drivers, tracks and components",
      "SMD soldering and rework practice",
      "Testing a repaired module on the bench",
    ],
  },
  {
    slug: "ecu-programming-course",
    icon: "cpu",
    name: "E.C.U Programming Course",
    category: "Programming",
    shortDescription: "Read, write and set up ECUs using workshop programming tools.",
    description:
      "Learn how ECU data is read, backed up, written and matched to a vehicle, with hands-on practice on programming tools.",
    covers: ["ECU read / write", "Backup & restore", "Module matching", "Programming tools"],
    features: [
      "Understanding ECU memory and data",
      "Reading and backing up ECU data safely",
      "Writing, restoring and setting up modules",
      "Matching a module to a vehicle",
      "Verifying communication after programming",
    ],
  },
  {
    slug: "car-scanning-diagnostics-course",
    icon: "scan",
    name: "Car Scanning & Diagnostics Course",
    category: "Diagnostics",
    shortDescription: "Use scanners to read faults and understand live data.",
    description:
      "Build the diagnostic skills every modern garage needs: connecting a scanner, reading codes, understanding live data and deciding what to check next.",
    covers: ["OBD scanning", "Fault codes", "Live data", "Warning lights"],
    features: [
      "How vehicle communication networks work",
      "Reading and clearing fault codes properly",
      "Understanding live data and sensor values",
      "Diagnosing engine, ABS and air bag warnings",
      "A step-by-step diagnostic approach",
    ],
  },
  {
    slug: "key-coding-air-bag-course",
    icon: "key",
    name: "Key Coding & Air Bag Programming Course",
    category: "Programming",
    shortDescription: "Key coding and SRS module programming, hands-on.",
    description:
      "Two high-demand workshop skills in one course: coding car keys to the immobilizer system and resetting or programming air bag (SRS) modules.",
    covers: ["Transponder keys", "Immobilizer", "SRS modules", "Crash-data reset"],
    features: [
      "How immobilizer and transponder systems work",
      "Key coding and spare key programming practice",
      "SRS system layout and fault diagnosis",
      "Air bag module reset and programming",
      "Safety practices around air bag systems",
    ],
  },
  {
    slug: "sensor-testing-wiring-course",
    icon: "sensor",
    name: "Sensor Testing & Wiring Checking Course",
    category: "Electrical",
    shortDescription: "Test sensors and trace wiring faults with confidence.",
    description:
      "Learn the electrical basics behind most car-electronics faults — testing sensors, tracing wiring problems and reading simple circuit diagrams.",
    covers: ["Sensors", "Wiring diagrams", "Continuity & shorts", "Multimeter use"],
    features: [
      "Automotive electrical basics",
      "Testing common engine and chassis sensors",
      "Finding open circuits and short circuits",
      "Reading wiring diagrams and harness layouts",
      "Practical fault-tracing exercises",
    ],
  },
  {
    slug: "complete-car-electronics-course",
    icon: "graduation",
    name: "Complete Car Electronics Course",
    category: "Complete Programme",
    shortDescription: "The full journey: scanning, ECM repair, ECU, keys and air bags.",
    description:
      "For learners who want to build a complete career in car electronics. Covers the full range of what the workshop does, from scanning and sensor testing to ECM repair and programming.",
    covers: ["Scanning", "ECM repair", "ECU programming", "Key coding", "Air bag", "Wiring"],
    features: [
      "All six core workshop skills in one programme",
      "Practical work on real modules and vehicles",
      "A clear path from basics to advanced repair",
      "Suitable for mechanics, technicians and new learners",
      "Call us to discuss the right starting point",
    ],
  },
];

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}
