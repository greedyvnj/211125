import { BandwidthConstants, ChecklistSection, DeviceCounts } from './types';

export const USAGE_MODEL: BandwidthConstants = {
  phoneIdle: { down: 0.5, up: 0.1 },
  tabletIdle: { down: 0.6, up: 0.1 },
  laptopSync: { down: 1.0, up: 0.3 },
  // Specific gadget profiles
  gadgetLow: { down: 0.05, up: 0.05 },   // Smart plugs, lights
  gadgetMedium: { down: 0.5, up: 0.2 },  // Robot vacuums, fridges
  gadgetHigh: { down: 2.0, up: 1.0 },    // Hubs, smart speakers with screens
  
  cam: { down: 0.1, up: 2.0 },
  doorbell: { down: 0.1, up: 1.5 },
  babyMonitor: { down: 0.1, up: 1.0 },
  hdStream: { down: 5.0, up: 0.5 },
  uhdStream: { down: 25.0, up: 1.0 },
  gameOnline: { down: 3.0, up: 1.0 },
  gameDownload: { down: 20.0, up: 2.0 },
  videoCallHD: { down: 3.0, up: 3.0 },
};

export const DEFAULT_INPUTS: DeviceCounts = {
  adultsPhones: 2,
  kidsPhones: 2,
  tablets: 1,
  laptops: 2,
  securityCameras: 2,
  doorbell: 1,
  babyMonitor: 1,
  customGadgets: [
    { id: 'g1', name: 'Living Room Smart Plug', type: 'low' },
    { id: 'g2', name: 'Alexa / Smart Speaker', type: 'medium' },
    { id: 'g3', name: 'Smart Thermostat', type: 'low' }
  ],
  hdStreams: 1,
  uhdStreams: 1,
  onlineGaming: 1,
  gameDownloads: 0,
  videoCalls: 1,
};

export const CHECKLIST_DATA: ChecklistSection[] = [
  {
    title: "This Weekend: 30-Minute Readiness Sprint",
    items: [
      { id: "c1", text: "Count every connected thing", subtext: "Doorbell, cameras, thermostat, turkey probe, baby monitor, TV/streaming stick, consoles, laptops, phones, smart plugs, toys and toothbrushes." },
      { id: "c2", text: "Move your router high, central and in the open", subtext: "Not behind the TV or in a cupboard." },
      { id: "c3", text: "Update the big hitters", subtext: "Smart TV, streaming apps and games consoles." },
      { id: "c4", text: "Have your Wi-Fi name and password handy for guests", subtext: "Note weak-signal rooms (plan mesh if needed)." }
    ]
  },
  {
    title: "Contract & Switching Check (Do This Week)",
    items: [
      { id: "c5", text: "Check your current contract end date and notice period", subtext: "Often up to 30 days." },
      { id: "c6", text: "Look for mid-contract price-rise clauses", subtext: "Decide if now’s the time to switch." },
      { id: "c7", text: "If mid-contract, weigh exit fees against a stress-free Christmas" },
      { id: "c8", text: "Pre-qualify and book your Voneus Full fibre installation", subtext: "Aim to book within the next four weeks; local availability varies." }
    ]
  },
  {
    title: "Week-by-Week Plan",
    items: [
      { id: "c9", text: "Week 1: Do the sprint, check contract, book install" },
      { id: "c10", text: "Week 2: Optimise router placement; order mesh if needed" },
      { id: "c11", text: "Week 3: Run all TV/console/app updates; label smart plugs" },
      { id: "c12", text: "Week 4: Installation week (if booked)", subtext: "Confirm everything’s stable at peak time." },
      { id: "c13", text: "Week 5 (Christmas week): Connect new gifts one-by-one" }
    ]
  },
  {
    title: "Day-Of Hosting Reminders",
    items: [
      { id: "c14", text: "Put the Wi-Fi details card where visitors can see it" },
      { id: "c15", text: "Pause game downloads during big video calls" },
      { id: "c16", text: "Keep the router clear of tinsel, furniture and the tree" },
      { id: "c17", text: "Enjoy the telly, streaming and gaming — no buffering, no drama" }
    ]
  }
];