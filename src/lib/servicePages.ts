export type ServiceSlug =
  | "washing-machine-repair"
  | "front-load-washing-machine-repair"
  | "top-load-washing-machine-repair"
  | "fully-automatic-semi-automatic-washing-machine-repair";

export interface ProblemItem {
  title: string;
  symptom: string;
  solution: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface IncludedHighlight {
  title: string;
  description: string;
  image: string;
}

export interface BrandSupportItem {
  name: string;
  specialty: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: ServiceSlug;
  path: `/${ServiceSlug}`;
  serviceName: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  badge: string;
  h1Prefix: string;
  h1Accent: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  highlights: { label: string; value: string }[];
  detailedTitle: string;
  detailedParagraphs: string[];
  includedHighlights: IncludedHighlight[];
  problemsTitle: string;
  problemsSubtitle: string;
  commonProblems: ProblemItem[];
  processTitle: string;
  processSubtitle: string;
  processSteps: ProcessStep[];
  brandsIntro: string;
  supportedBrands: BrandSupportItem[];
  faqs: FAQItem[];
  relatedSlugs: ServiceSlug[];
}

export const SERVICE_PAGES: Record<ServiceSlug, ServicePageData> = {
  "washing-machine-repair": {
    slug: "washing-machine-repair",
    path: "/washing-machine-repair",
    serviceName: "Washing Machine Repair",
    shortLabel: "Washing Machine Repair",
    seoTitle:
      "Washing Machine Repair in Selected Areas of Navi Mumbai | Perfect Appliance Repair",
    seoDescription:
      "Independent doorstep washing machine repair in selected areas of Navi Mumbai for front load, top load, fully automatic, and semi-automatic washers. Call +91 63882 39273.",
    badge: "Independent Doorstep Washing Machine Service",
    h1Prefix: "Washing Machine Repair",
    h1Accent: "in Selected Areas of Navi Mumbai",
    heroSummary:
      "Independent doorstep inspection and repair for front load, top load, fully automatic, and semi-automatic washing machines. Service recommendations and spare parts depend on the appliance model and fault condition.",
    heroImage: "/images/hero.jpg",
    heroImageAlt: "Doorstep washing machine inspection and repair in Navi Mumbai",
    highlights: [
      { label: "Service Model", value: "Doorstep Home Visit" },
      { label: "Service Area", value: "Selected Navi Mumbai Areas" },
      { label: "Provider Type", value: "Independent Provider" },
    ],
    detailedTitle: "Independent Doorstep Washing Machine Repair Service",
    detailedParagraphs: [
      "Perfect Appliance Repair is an independent individual home-service provider focused exclusively on washing machine inspection and repair in selected areas of Navi Mumbai.",
      "Because every washer fault is different, an on-site inspection is performed first to check the electrical supply, water inlet, drainage, mechanical drive components, or control board. Repair options, required compatible spare parts, and estimated costs depend on the specific machine model, condition, and parts availability.",
      "Before any repair work or part replacement begins, the issue found during inspection and the repair estimate are explained clearly so you can decide how you wish to proceed. Perfect Appliance Repair operates independently and is not an authorized service center for any appliance manufacturer.",
    ],
    includedHighlights: [
      {
        title: "PCB & Display Diagnostics",
        description:
          "Troubleshooting power supply faults, control board errors, and unresponsive display panels based on model condition.",
        image: "/images/pcb-repair.jpg",
      },
      {
        title: "Motor, Pump & Drain Checks",
        description:
          "Inspection and repair or replacement of faulty drain pumps, inlet solenoid valves, belts, and drive motors.",
        image: "/images/pump-repair.jpg",
      },
      {
        title: "Drum, Bearing & Tub Cleaning",
        description:
          "Checking worn drum bearings, suspension components, water leaks, and internal tub scaling or residue buildup.",
        image: "/images/deep-cleaning.jpg",
      },
    ],
    problemsTitle: "Common Washing Machine Issues Addressed",
    problemsSubtitle:
      "Examples of common washing machine faults inspected at your doorstep, subject to appliance condition and repair feasibility.",
    commonProblems: [
      {
        title: "Machine Not Turning On or Dead Display",
        symptom: "No indicator lights, unresponsive panel, or power tripping.",
        solution:
          "Inspection of power cord, socket supply, wiring connections, and control board components to determine repair feasibility.",
      },
      {
        title: "Water Not Draining After Wash",
        symptom: "Water remains inside the drum or a drain error appears.",
        solution:
          "Checking the drain filter/coin trap, drain hose path, and drain pump motor for blockages or electrical failure.",
      },
      {
        title: "Washer Not Spinning Properly",
        symptom: "Wash cycle finishes but clothes stay wet or drum does not spin.",
        solution:
          "Inspecting the door or lid switch, drive belt, capacitor, motor, or clutch mechanism depending on the machine type.",
      },
      {
        title: "Excessive Noise & Heavy Vibration",
        symptom: "Loud knocking, grinding, or shaking during wash or spin.",
        solution:
          "Checking machine leveling, shock absorbers, suspension rods, and drum bearings to recommend appropriate repairs.",
      },
      {
        title: "Water Leakage Under or Around Machine",
        symptom: "Water pooling during fill, wash, or drain stages.",
        solution:
          "Inspecting inlet hose joints, rubber door gaskets, drain bellows, and internal tub hoses for wear or looseness.",
      },
      {
        title: "Cycle Interruptions & Error Codes",
        symptom: "Machine pauses mid-cycle or displays a fault code.",
        solution:
          "Checking water level pressure sensors, door interlock switches, inlet valves, and wiring connections.",
      },
    ],
    processTitle: "How Doorstep Service Works",
    processSubtitle:
      "A straightforward inspection-first process with clear communication before any repair.",
    processSteps: [
      {
        step: "01",
        title: "Call or WhatsApp Enquiry",
        description:
          "Call +91 63882 39273 or message on WhatsApp with your washing machine type, locality in Navi Mumbai, and issue.",
      },
      {
        step: "02",
        title: "Appointment Confirmation",
        description:
          "Availability for your locality and a suitable visit window are confirmed directly before scheduling.",
      },
      {
        step: "03",
        title: "Inspection & Estimate",
        description:
          "After inspecting the machine at your home, the likely fault, spare parts requirement, and cost estimate are shared upfront.",
      },
      {
        step: "04",
        title: "Approval, Repair & Test",
        description:
          "Work proceeds only with your approval, followed by functional testing of wash, drain, and spin cycles.",
      },
    ],
    brandsIntro:
      "Independent repair support for common household washing machine brands. Perfect Appliance Repair is not affiliated with or authorized by any manufacturer listed below.",
    supportedBrands: [
      { name: "LG", specialty: "Front & Top Load Models" },
      { name: "Samsung", specialty: "Automatic & Semi-Automatic" },
      { name: "IFB", specialty: "Front & Top Load Systems" },
      { name: "Bosch", specialty: "Front Load Washers" },
      { name: "Whirlpool", specialty: "Automatic & Semi-Automatic" },
      { name: "Haier", specialty: "Front, Top & Twin Tub" },
      { name: "Panasonic", specialty: "Top Load & Semi-Automatic" },
      { name: "Godrej", specialty: "Automatic & Semi-Automatic" },
      { name: "Siemens", specialty: "Front Load Models" },
      { name: "Voltas Beko", specialty: "Automatic & Semi-Automatic" },
      { name: "Electrolux", specialty: "Front & Top Load Models" },
      { name: "Lloyd", specialty: "Automatic & Twin Tub" },
    ],
    faqs: [
      {
        question: "Are you an authorized brand service center?",
        answer:
          "No. Perfect Appliance Repair is an independent individual washing machine repair service provider and is not affiliated with or authorized by any washing machine manufacturer.",
      },
      {
        question: "Do you repair appliances other than washing machines?",
        answer:
          "No. Our service is focused specifically on washing machine inspection and repair (front load, top load, fully automatic, and semi-automatic models).",
      },
      {
        question: "Can every washing machine issue be repaired at home?",
        answer:
          "Many common faults—such as drain blockages, inlet valves, door locks, belts, pumps, and suspension parts—can be addressed at home, depending on the appliance model, condition, and spare part availability. Major faults or sealed-tub models are assessed during inspection.",
      },
      {
        question: "How is pricing decided?",
        answer:
          "Repair pricing depends on the fault found and any replacement parts required. An estimate is shared after inspection so you can approve the work before repair proceeds.",
      },
      {
        question: "How do I know if my area in Navi Mumbai is covered?",
        answer:
          "Service is offered in selected areas of Navi Mumbai depending on schedule and location. Please call or WhatsApp with your locality or sector to confirm availability.",
      },
      {
        question: "Do you have a physical shop or walk-in office?",
        answer:
          "No. Perfect Appliance Repair operates strictly as a doorstep home-service provider without a commercial walk-in office.",
      },
    ],
    relatedSlugs: [
      "front-load-washing-machine-repair",
      "top-load-washing-machine-repair",
      "fully-automatic-semi-automatic-washing-machine-repair",
    ],
  },

  "front-load-washing-machine-repair": {
    slug: "front-load-washing-machine-repair",
    path: "/front-load-washing-machine-repair",
    serviceName: "Front Load Washing Machine Repair",
    shortLabel: "Front Load",
    seoTitle:
      "Front Load Washing Machine Repair in Navi Mumbai | Independent Service | Perfect Appliance Repair",
    seoDescription:
      "Independent doorstep front load washing machine repair in selected areas of Navi Mumbai. Inspection and repair for door locks, gaskets, drain pumps, shock absorbers, and error codes.",
    badge: "Independent Front Load Doorstep Service",
    h1Prefix: "Front Load Washing Machine Repair",
    h1Accent: "Doorstep Service",
    heroSummary:
      "Independent doorstep inspection and repair for front load washing machines in selected areas of Navi Mumbai. Repair feasibility and spare parts depend on your washer's design and condition.",
    heroImage: "/images/front-load-repair.jpg",
    heroImageAlt: "Front load washing machine doorstep repair service",
    highlights: [
      { label: "Machine Type", value: "Front Load Washers" },
      { label: "Service Model", value: "Doorstep Inspection" },
      { label: "Service Area", value: "Selected Navi Mumbai Areas" },
    ],
    detailedTitle: "Doorstep Front Load Washing Machine Inspection & Repair",
    detailedParagraphs: [
      "Front load washing machines use horizontal drums, electronic door interlocks, water heating elements, drain pumps, shock absorbers, and electronic control modules. When one component fails, it can stop the cycle, prevent the door from opening, or cause heavy vibration.",
      "Perfect Appliance Repair provides independent doorstep inspection for front load machines in selected areas of Navi Mumbai. Fault checks cover the drain filter, pump, door lock latch, rubber door gasket, damper struts, heating circuit, and control board.",
      "Because front load tub assemblies differ by model (some use bolted outer tubs while others have welded sealed tubs), repair recommendations and part options are explained clearly after examining your machine on site.",
    ],
    includedHighlights: [
      {
        title: "Drum Bearing & Tub Inspection",
        description:
          "Checking noisy drum rotation, bearing wear, seals, and whether your specific tub design supports bearing replacement.",
        image: "/images/bearing-replacement.jpg",
      },
      {
        title: "Door Lock & Rubber Gasket",
        description:
          "Inspecting jammed door interlock switches, latches, and worn or leaking front door rubber boots.",
        image: "/images/door-lock-repair.jpg",
      },
      {
        title: "Shock Absorbers & Suspension",
        description:
          "Checking worn damper struts and springs that contribute to heavy shaking or banging during spin cycles.",
        image: "/images/shock-absorber-replacement.jpg",
      },
    ],
    problemsTitle: "Common Front Load Washing Machine Issues",
    problemsSubtitle:
      "Typical front load malfunctions inspected at home before recommending repair steps.",
    commonProblems: [
      {
        title: "Door Won't Open or Lock Error",
        symptom: "Door remains locked after cycle or machine fails to start.",
        solution:
          "Safely checking trapped water, inspecting the PTC door interlock switch, handle latch, and wiring connection.",
      },
      {
        title: "Loud Rumbling or Grinding During Spin",
        symptom: "Heavy noise when the drum accelerates to spin speed.",
        solution:
          "Inspecting drum bearings, water seal, and spider support to advise whether repair or part replacement is practical.",
      },
      {
        title: "Water Leaking From Front Door",
        symptom: "Water dripping from beneath the circular door during wash.",
        solution:
          "Checking the rubber door gasket for tears, buildup, or loose retaining clamps, as well as detergent drawer hoses.",
      },
      {
        title: "Heavy Shaking or Machine Movement",
        symptom: "Washer vibrates excessively or shifts position during spin.",
        solution:
          "Inspecting shock absorber dampers, suspension springs, and floor leveling.",
      },
      {
        title: "Water Not Heating During Hot Cycles",
        symptom: "Heated wash programs run cold or stop with a heater fault.",
        solution:
          "Testing the heating element, temperature thermistor, and wiring connections.",
      },
      {
        title: "Drain Blockage & Pump Issues",
        symptom: "Water stays in the drum and the spin stage does not start.",
        solution:
          "Cleaning the drain trap filter, checking the drain hose, and testing the drain pump motor.",
      },
    ],
    processTitle: "Front Load Service Process",
    processSubtitle:
      "Clear on-site diagnosis and approval before any component replacement.",
    processSteps: [
      {
        step: "01",
        title: "Share Model & Symptom",
        description:
          "Call +91 63882 39273 or send a WhatsApp message with your front load brand, issue, and Navi Mumbai locality.",
      },
      {
        step: "02",
        title: "On-Site Fault Check",
        description:
          "Inspection of the drain trap, door lock, heater, dampers, motor, and control board at your home.",
      },
      {
        step: "03",
        title: "Estimate & Approval",
        description:
          "Repair options and estimated charges are explained clearly before any compatible spare part is fitted.",
      },
      {
        step: "04",
        title: "Functional Cycle Check",
        description:
          "Testing water fill, drain, and spin stability after repair to confirm normal operation.",
      },
    ],
    brandsIntro:
      "Independent service for major front load washing machine brands. Perfect Appliance Repair is not an authorized service center for any brand listed.",
    supportedBrands: [
      { name: "Bosch", specialty: "Front Load Models" },
      { name: "IFB", specialty: "Front Load Models" },
      { name: "LG", specialty: "Direct Drive & Inverter" },
      { name: "Samsung", specialty: "EcoBubble & Digital Models" },
      { name: "Siemens", specialty: "Front Load Models" },
      { name: "Whirlpool", specialty: "Front Load Models" },
      { name: "Electrolux", specialty: "Front Load Models" },
      { name: "Voltas Beko", specialty: "Front Load Models" },
      { name: "Haier", specialty: "Front Load Models" },
      { name: "Godrej", specialty: "Front Load Models" },
    ],
    faqs: [
      {
        question: "Why is my front load washing machine making a loud noise when spinning?",
        answer:
          "A loud roaring or grinding sound during high-speed spin often points to worn drum bearings or damaged suspension dampers. An inspection is needed to check the tub design and condition before recommending repair.",
      },
      {
        question: "Can a jammed front load door be checked without breaking the glass?",
        answer:
          "In many cases, yes—by draining any standing water and checking the door lock latch or handle mechanism safely before replacing any faulty lock switch.",
      },
      {
        question: "Can you repair every front load drum bearing at home?",
        answer:
          "Repair feasibility depends on the machine model. Washers with bolted outer tubs differ from sealed welded-tub models, so bearing repair options are confirmed after inspecting your specific unit.",
      },
      {
        question: "Why does my front load washer smell musty or leak near the door?",
        answer:
          "Lint, detergent buildup, or small tears in the rubber door boot gasket can cause odors or leaks. Inspecting the gasket shows whether cleaning or gasket replacement is required.",
      },
      {
        question: "Are you affiliated with Bosch, IFB, LG, or Samsung?",
        answer:
          "No. Perfect Appliance Repair is an independent individual service provider and is not authorized by or affiliated with any washing machine manufacturer.",
      },
    ],
    relatedSlugs: [
      "washing-machine-repair",
      "top-load-washing-machine-repair",
      "fully-automatic-semi-automatic-washing-machine-repair",
    ],
  },

  "top-load-washing-machine-repair": {
    slug: "top-load-washing-machine-repair",
    path: "/top-load-washing-machine-repair",
    serviceName: "Top Load Washing Machine Repair",
    shortLabel: "Top Load",
    seoTitle:
      "Top Load Washing Machine Repair in Navi Mumbai | Independent Service | Perfect Appliance Repair",
    seoDescription:
      "Independent doorstep top load washing machine repair in selected areas of Navi Mumbai. Inspection and repair for pulsators, inlet valves, lid switches, suspension rods, and spin issues.",
    badge: "Independent Top Load Doorstep Service",
    h1Prefix: "Top Load Washing Machine Repair",
    h1Accent: "Doorstep Service",
    heroSummary:
      "Independent doorstep inspection and repair for top load washing machines in selected areas of Navi Mumbai, covering pulsator, inlet valve, lid switch, suspension rod, and spin faults.",
    heroImage: "/images/top-load-repair.jpg",
    heroImageAlt: "Top load washing machine doorstep inspection and repair",
    highlights: [
      { label: "Machine Type", value: "Top Load Washers" },
      { label: "Service Model", value: "Doorstep Inspection" },
      { label: "Service Area", value: "Selected Navi Mumbai Areas" },
    ],
    detailedTitle: "Doorstep Top Load Washing Machine Inspection & Repair",
    detailedParagraphs: [
      "Top load washing machines rely on vertical tubs, pulsators or impellers, water inlet solenoid valves, pressure sensors, lid safety switches, suspension rods, and gearbox or clutch assemblies.",
      "Perfect Appliance Repair inspects top load faults at your home in selected areas of Navi Mumbai—whether your washer fills slowly, overflows, refuses to enter the spin cycle, bangs against the cabinet, or displays sensor error codes.",
      "All repair recommendations and pricing depend on the actual fault discovered during inspection and the compatibility and availability of spare parts for your specific model.",
    ],
    includedHighlights: [
      {
        title: "Spin & Clutch / Gearbox Checks",
        description:
          "Inspecting spin cycle failure, drive belts, clutch springs, and gearbox assemblies.",
        image: "/images/spin-problem-repair.jpg",
      },
      {
        title: "Water Inlet & Drain Checks",
        description:
          "Checking slow fill or overflow caused by solenoid inlet valves, drain motors, or pressure switches.",
        image: "/images/drain-problem-repair.jpg",
      },
      {
        title: "Motor & Pulsator Service",
        description:
          "Diagnosing weak wash agitation, worn pulsator splines, capacitor faults, and motor issues.",
        image: "/images/motor-repair.jpg",
      },
    ],
    problemsTitle: "Common Top Load Washing Machine Issues",
    problemsSubtitle:
      "Frequent mechanical, water-flow, and sensor problems checked during a doorstep visit.",
    commonProblems: [
      {
        title: "Pulsator Rotates Weakly or Stops",
        symptom: "Motor hums or clothes barely move during the wash cycle.",
        solution:
          "Checking the pulsator hub splines, drive belt, start/run capacitor, motor, and gearbox condition.",
      },
      {
        title: "Tub Banging & Unbalanced Spin Stops",
        symptom: "Inner tub hits the outer body and keeps restarting rinse.",
        solution:
          "Checking fatigued suspension damper rods and cabinet leveling.",
      },
      {
        title: "Slow Water Fill or Continuous Overflow",
        symptom: "Washer takes too long to fill or water does not shut off.",
        solution:
          "Cleaning clogged inlet mesh filters and testing the solenoid water valve, air tube, and pressure level sensor.",
      },
      {
        title: "Machine Washes But Won't Spin Dry",
        symptom: "Clothes remain soaking wet after the cycle finishes.",
        solution:
          "Inspecting the lid safety switch, drain tractor motor, clutch actuator, and belt.",
      },
      {
        title: "Grinding Noise During Wash or Spin",
        symptom: "Metallic clicking or loud noise coming from beneath the tub.",
        solution:
          "Checking the transmission/gearbox assembly and shaft bearings for wear.",
      },
      {
        title: "Control Panel or Sensor Errors",
        symptom: "Unresponsive touch buttons or recurring sensor fault codes.",
        solution:
          "Inspecting keypad/PCB moisture exposure, wiring harnesses, and water-level sensors.",
      },
    ],
    processTitle: "Top Load Service Process",
    processSubtitle:
      "Honest diagnosis and clear cost communication before repair starts.",
    processSteps: [
      {
        step: "01",
        title: "Enquire by Call or WhatsApp",
        description:
          "Call +91 63882 39273 or message on WhatsApp with your top load brand, issue, and Navi Mumbai area.",
      },
      {
        step: "02",
        title: "Mechanical & Sensor Check",
        description:
          "Testing inlet valves, pressure switch, lid sensor, suspension rods, belt, and drive components.",
      },
      {
        step: "03",
        title: "Upfront Quote & Repair",
        description:
          "Proceeding only after you approve the repair estimate and compatible part replacement.",
      },
      {
        step: "04",
        title: "Wash, Drain & Spin Test",
        description:
          "Checking water filling, agitation, draining, and balanced spin after repair.",
      },
    ],
    brandsIntro:
      "Independent repair support for common top load washing machine brands. Not affiliated with or authorized by any manufacturer.",
    supportedBrands: [
      { name: "LG", specialty: "Top Load Models" },
      { name: "Samsung", specialty: "Top Load Models" },
      { name: "Whirlpool", specialty: "Top Load Models" },
      { name: "Panasonic", specialty: "Top Load Models" },
      { name: "Godrej", specialty: "Top Load Models" },
      { name: "Haier", specialty: "Top Load Models" },
      { name: "IFB", specialty: "Top Load Models" },
      { name: "Lloyd", specialty: "Top Load Models" },
      { name: "Onida", specialty: "Top Load Models" },
      { name: "Kelvinator", specialty: "Top Load Models" },
    ],
    faqs: [
      {
        question: "Why does my top load washer bang against the sides during spin?",
        answer:
          "Even when laundry is loaded evenly, worn suspension rods can allow the inner tub to sway excessively and hit the cabinet. Inspecting all four rods determines whether a set replacement is needed.",
      },
      {
        question: "My top load machine washes fine but will not spin. What causes this?",
        answer:
          "Common causes include a faulty lid safety switch, a blocked drain path, a worn drain motor, or a clutch/gearbox issue. An on-site check identifies the exact cause.",
      },
      {
        question: "Why does water keep dripping into the drum when the washer is off?",
        answer:
          "A worn or debris-stuck inlet solenoid valve may fail to close completely. Cleaning or replacing the inlet valve typically resolves this when confirmed on inspection.",
      },
      {
        question: "Can hard-water scale and lint buildup inside a top load tub be cleaned?",
        answer:
          "Yes, drum dismantling and tub cleaning can be performed where the model allows safe disassembly, depending on tub condition.",
      },
      {
        question: "Do you provide service across all of Navi Mumbai?",
        answer:
          "Service is available in selected areas of Navi Mumbai depending on schedule. Please contact us with your sector or locality to confirm availability.",
      },
    ],
    relatedSlugs: [
      "washing-machine-repair",
      "front-load-washing-machine-repair",
      "fully-automatic-semi-automatic-washing-machine-repair",
    ],
  },

  "fully-automatic-semi-automatic-washing-machine-repair": {
    slug: "fully-automatic-semi-automatic-washing-machine-repair",
    path: "/fully-automatic-semi-automatic-washing-machine-repair",
    serviceName: "Fully Automatic & Semi Automatic Washing Machine Repair",
    shortLabel: "Fully & Semi Automatic",
    seoTitle:
      "Fully Automatic & Semi Automatic Washing Machine Repair Navi Mumbai | Perfect Appliance Repair",
    seoDescription:
      "Independent doorstep repair for fully automatic and semi-automatic twin-tub washing machines in selected areas of Navi Mumbai. Timers, spin motors, drain valves, sensors, and PCBs.",
    badge: "Independent Fully & Semi-Automatic Service",
    h1Prefix: "Fully Automatic & Semi Automatic",
    h1Accent: "Washing Machine Repair",
    heroSummary:
      "Independent doorstep diagnosis and repair for electronic fully automatic washers and twin-tub semi-automatic washing machines in selected areas of Navi Mumbai.",
    heroImage: "/images/fully-automatic-repair.jpg",
    heroImageAlt:
      "Doorstep inspection of fully automatic and semi automatic washing machines",
    highlights: [
      { label: "Machine Types", value: "Fully & Semi Auto" },
      { label: "Service Model", value: "Doorstep Inspection" },
      { label: "Service Area", value: "Selected Navi Mumbai Areas" },
    ],
    detailedTitle:
      "Inspection & Repair for Fully Automatic & Semi-Automatic Washers",
    detailedParagraphs: [
      "Fully automatic and semi-automatic washing machines work differently and require different diagnostic checks. Fully automatic models use electronic control boards, water pressure sensors, automatic inlet valves, and safety interlocks, while semi-automatic twin-tub machines use mechanical wash and spin timers, separate motors, spin bellow seals, and manual drain selector valves.",
      "Perfect Appliance Repair provides independent doorstep inspection for both machine types in selected areas of Navi Mumbai. Common checks include PCB and sensor faults on automatic models, as well as spin dryer motors, brake cables, bellow water seals, timers, and drain stoppers on semi-automatic models.",
      "Every repair depends on the specific machine condition and part availability, and an upfront estimate is shared after inspection before any work is carried out.",
    ],
    includedHighlights: [
      {
        title: "Fully Automatic PCB & Sensors",
        description:
          "Checking control boards, touch panels, pressure sensors, and cycle stoppages on automatic washers.",
        image: "/images/display-error-repair.jpg",
      },
      {
        title: "Semi-Auto Spin Motor & Timers",
        description:
          "Inspecting wash/spin timer switches, capacitors, spin brake cables, and twin-tub motors.",
        image: "/images/motor-repair.jpg",
      },
      {
        title: "Drain Valves & Leakage Checks",
        description:
          "Checking semi-auto drain bellow seals, drain rubber stoppers, selector tapes, and hose leaks.",
        image: "/images/water-leakage-repair.jpg",
      },
    ],
    problemsTitle:
      "Common Fully Automatic & Semi-Automatic Issues",
    problemsSubtitle:
      "Typical faults checked across electronic automatic washers and twin-tub semi-automatic machines.",
    commonProblems: [
      {
        title: "Semi-Automatic Spin Dryer Not Rotating",
        symptom: "Wash tub works, but dryer tub hums or stays still.",
        solution:
          "Checking the spin lid brake cable, capacitor, spin bellow seal, and spin motor windings.",
      },
      {
        title: "Wash or Spin Timer Stuck / Not Working",
        symptom: "Timer knob spins freely or motor runs without stopping.",
        solution:
          "Inspecting mechanical wash or spin timer switches and wiring connections for replacement.",
      },
      {
        title: "Wash Tub Not Holding Water (Semi-Auto)",
        symptom: "Water drains out even when the selector knob is on Wash.",
        solution:
          "Clearing coins or lint inside the drain housing, checking the rubber drain stopper, or replacing a snapped drain cable.",
      },
      {
        title: "Fully Automatic Stops Mid-Cycle",
        symptom: "Machine pauses before rinse or spin and displays an error.",
        solution:
          "Checking the drain pump, water level pressure sensor, door/lid switch, and control PCB.",
      },
      {
        title: "Water Leaking onto Spin Motor",
        symptom: "Water dripping under the spin tub or causing power trips.",
        solution:
          "Inspecting the spin bellow rubber seal, shaft condition, and electrical insulation.",
      },
      {
        title: "Overfilling or No Water Intake",
        symptom: "Water continues filling non-stop or fails to enter the drum.",
        solution:
          "Checking the solenoid inlet valve, mesh screen, and pressure switch air hose.",
      },
    ],
    processTitle: "Doorstep Repair Process",
    processSubtitle:
      "Straightforward inspection, transparent estimate, and functional testing.",
    processSteps: [
      {
        step: "01",
        title: "Call or WhatsApp Enquiry",
        description:
          "Share whether your machine is fully automatic or semi-automatic along with the symptom and your area.",
      },
      {
        step: "02",
        title: "Safety & Fault Inspection",
        description:
          "Checking electrical safety, motors, capacitors, timers, seals, valves, and electronics on site.",
      },
      {
        step: "03",
        title: "Approval & Repair",
        description:
          "After you review and approve the estimate, compatible spare parts are fitted at your home.",
      },
      {
        step: "04",
        title: "Wash & Spin Verification",
        description:
          "Testing wash, drain, and spin operations for proper function and leaks.",
      },
    ],
    brandsIntro:
      "Independent repair service for major fully automatic and semi-automatic washer brands. Not affiliated with or authorized by any brand listed.",
    supportedBrands: [
      { name: "LG", specialty: "Fully & Semi Automatic" },
      { name: "Whirlpool", specialty: "Fully & Semi Automatic" },
      { name: "Samsung", specialty: "Fully & Semi Automatic" },
      { name: "Godrej", specialty: "Fully & Semi Automatic" },
      { name: "Haier", specialty: "Twin Tub & Automatic" },
      { name: "Voltas Beko", specialty: "Semi & Fully Automatic" },
      { name: "IFB", specialty: "Automatic Models" },
      { name: "Panasonic", specialty: "Twin Tub & Automatic" },
      { name: "Onida", specialty: "Twin Tub & Automatic" },
      { name: "Lloyd", specialty: "Semi & Fully Automatic" },
    ],
    faqs: [
      {
        question:
          "Why does water leak onto my semi-automatic spin motor and trip the MCB?",
        answer:
          "A worn or torn spin bellow rubber seal can let water drip onto the spin motor shaft and windings. Inspecting both the seal and motor condition shows whether replacing the seal or motor is required.",
      },
      {
        question:
          "Why won't my semi-automatic wash tub hold water?",
        answer:
          "Small objects like coins or buttons trapped under the drain valve, a hardened rubber stopper, or a broken drain selector tape commonly cause continuous draining.",
      },
      {
        question:
          "My fully automatic machine stops mid-cycle with an error code. Can you check it at home?",
        answer:
          "Yes, doorstep diagnosis covers common mid-cycle stops such as drain blockages, pressure sensor issues, door/lid lock faults, and PCB checks.",
      },
      {
        question:
          "Is it worth repairing an older washing machine?",
        answer:
          "After inspecting the machine's overall condition and required parts, a straightforward cost estimate is shared so you can decide whether repair makes practical sense.",
      },
    ],
    relatedSlugs: [
      "washing-machine-repair",
      "front-load-washing-machine-repair",
      "top-load-washing-machine-repair",
    ],
  },
};

export const ALL_SERVICE_SLUGS: ServiceSlug[] = [
  "washing-machine-repair",
  "front-load-washing-machine-repair",
  "top-load-washing-machine-repair",
  "fully-automatic-semi-automatic-washing-machine-repair",
];
