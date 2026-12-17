import type { IconName } from "@/components/ui/icon-map";

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  covers: string[];
};

export const services: Service[] = [
  {
    slug: "car-scanning",
    icon: "scan",
    title: "Car Scanning",
    shortDescription: "Find the real fault with proper computer diagnostics.",
    description:
      "Modern cars report problems through their control modules. We connect a scanner, read what each system is saying, and trace the fault to its source — so you repair the cause, not just clear a warning light.",
    features: [
      "Fault code (DTC) reading and clearing",
      "Live data and sensor value analysis",
      "Multi-system scan: engine, ABS, air bag, body and more",
      "Warning-light diagnosis (check engine, ABS, SRS)",
      "Pre-repair and post-repair verification scan",
      "Guidance on the next repair step",
    ],
    covers: ["Engine", "ABS", "Air Bag (SRS)", "Body Control", "Transmission", "Live Data"],
  },
  {
    slug: "ecm-repair",
    icon: "board",
    title: "E.C.M. Repair",
    shortDescription: "Bench-level repair of faulty engine control modules.",
    description:
      "When an Engine Control Module fails, replacing it is often expensive. Our workshop repairs ECMs at component level — finding the damaged driver, track, connector or solder joint and fixing it, then testing the module before it goes back.",
    features: [
      "Component-level fault finding on the board",
      "Injector, ignition and sensor driver repair",
      "Damaged track, connector and solder-joint repair",
      "Water, heat and short-circuit damage assessment",
      "Bench testing after repair",
      "Honest advice on repair vs. replacement",
    ],
    covers: ["ECM / ECU boards", "Driver ICs", "Connectors", "Power supply circuits", "Bench testing", "Soldering & rework"],
  },
  {
    slug: "ecu-programming",
    icon: "cpu",
    title: "E.C.U Programming",
    shortDescription: "Read, write and set up ECU software correctly.",
    description:
      "A repaired or replacement ECU often needs to be programmed before it will work in the car. We handle ECU reading, writing and setup so the module communicates properly with the vehicle.",
    features: [
      "ECU data reading and backup",
      "Writing and restoring ECU software",
      "Setting up replacement or repaired modules",
      "Matching the module to the vehicle",
      "Checking communication after programming",
      "Support for common workshop programming tools",
    ],
    covers: ["ECU read / write", "Backup & restore", "Module matching", "Bench & OBD methods", "Verification"],
  },
  {
    slug: "key-coding",
    icon: "key",
    title: "Key Coding",
    shortDescription: "Code and program car keys so the vehicle accepts them.",
    description:
      "A car key is more than metal — it carries a chip the vehicle must recognise. We code and program keys so a new or spare key starts the car properly.",
    features: [
      "Transponder / chip key coding",
      "Spare key programming",
      "Immobilizer communication checks",
      "Key-related starting problem diagnosis",
      "Module and key synchronisation",
      "Testing before hand-over",
    ],
    covers: ["Transponder keys", "Immobilizer", "Spare keys", "Key synchronisation"],
  },
  {
    slug: "air-bag-programming",
    icon: "airbag",
    title: "Air Bag Programming",
    shortDescription: "Air bag (SRS) module reset and programming.",
    description:
      "After an accident or a fault, the air bag (SRS) module can lock with stored crash data or error codes. We diagnose the SRS system and reset or programme the module so the warning is resolved and the system is ready to do its job.",
    features: [
      "SRS fault diagnosis and scanning",
      "Air bag module reset and programming",
      "Crash-data and error-code clearing",
      "Checking sensors, clock spring and wiring",
      "Post-repair SRS system verification",
      "Clear advice on what must be replaced",
    ],
    covers: ["SRS modules", "Crash data", "Clock spring", "Impact sensors", "Seat-belt pretensioners"],
  },
  {
    slug: "sensor-testing-wiring-check",
    icon: "sensor",
    title: "Sensor Testing & Wiring Checking",
    shortDescription: "Test sensors and trace wiring faults accurately.",
    description:
      "Many electronic faults are not in the computer at all — they are a bad sensor, a broken wire or a loose connector. We test sensors and check wiring so the fault is fixed at its real location.",
    features: [
      "Testing of engine and chassis sensors",
      "Wiring continuity, short and open-circuit checks",
      "Connector and harness inspection",
      "Signal and voltage verification",
      "Relay and fuse circuit checks",
      "Wiring-harness repair guidance",
    ],
    covers: ["Crank / cam sensors", "O2 sensors", "Throttle & MAP", "Harness testing", "Multimeter & scope checks"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
