import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faFlagCheckered, faTruck, faCamera, faCar, faGift, faDisplay, faRobot, faServer, faChartLine, faToolbox, faMountain } from "@fortawesome/pro-duotone-svg-icons";

export const site = {
  name: "Brandon Huckin",
  email: "huckin.brandon@gmail.com",
  location: "Oxfordshire, UK",
  codingSince: 2015,
  words: ["web apps", "Discord bots", "APIs", "deployments"],
  tagline:
    "Full-stack developer building web apps, Discord bots and the servers they run on. Taking on client work.",
  socials: [
    { label: "GitHub", href: "https://github.com/HuckinB", icon: "github" },
    { label: "X", href: "https://twitter.com/OfficialHuckinB", icon: "x" },
    { label: "Discord", href: "https://discord.com/users/228575716214702080", icon: "discord" },
  ],
};

export type Service = { title: string; blurb: string; points: string[]; icon: IconDefinition };

export const services: Service[] = [
  {
    title: "Websites and web apps",
    blurb: "Fast, responsive sites, portals and dashboards, designed and built end to end.",
    points: ["Next.js, TypeScript, Tailwind", "Logins, admin areas and payments", "Mobile first, installable as an app"],
    icon: faDisplay,
  },
  {
    title: "Discord bots",
    blurb: "Custom bots for communities and businesses that do exactly what you need.",
    points: ["Moderation, tickets and tooling", "Music and integrations", "Dashboards to manage them"],
    icon: faRobot,
  },
  {
    title: "Hosting and deployment",
    blurb: "Your project set up on a server and kept running, without you touching a terminal.",
    points: ["VPS setup, SSL and domains", "Git-based deploys", "Backups and monitoring"],
    icon: faServer,
  },
];

export const process = [
  { step: "01", title: "Brief", blurb: "You tell me what you need. I ask the awkward questions early." },
  { step: "02", title: "Scoping", blurb: "A clear scope, timeline and price before any work starts." },
  { step: "03", title: "Build", blurb: "I build it, with a live preview and regular updates." },
  { step: "04", title: "Launch", blurb: "Launched, handed over, and supported afterwards." },
];

export type Project = { name: string; blurb: string; href?: string; image?: string; icon: IconDefinition; tags: string[] };

export const projects: Project[] = [
  {
    name: "Kartify",
    image: "/images/projects/kartify.jpg",
    blurb: "A platform for groups who kart together: live timing, lap history and stats, now being rebuilt as an invite-only V2.",
    href: "https://kartify.live",
    icon: faFlagCheckered,
    tags: ["Next.js", "Django", "Live data"],
  },
  {
    name: "VTCGateway",
    blurb: "A platform for Virtual Trucking Companies: sign-in, admin, API and a drivers hub.",
    icon: faTruck,
    tags: ["Next.js", "API", "Auth"],
  },
  {
    name: "Replay",
    image: "/images/projects/replay.jpg",
    blurb: "Upload and share clips and highlights from events, like GoPro and dashcam footage from karting days.",
    href: "https://usereplay.app",
    icon: faCamera,
    tags: ["Next.js", "Cloudflare R2", "Video"],
  },
  {
    name: "Garage",
    blurb: "One place for every car in a household: documents, MOT history, mileage, costs and email reminders. Private garages for friends.",
    icon: faCar,
    tags: ["Next.js", "Fastify", "MySQL", "PWA"],
  },
  {
    name: "CuddleCrew",
    image: "/images/projects/cuddlecrew.jpg",
    blurb: "Online shop for a handmade crochet gift business.",
    href: "https://cuddlecrew.uk",
    icon: faGift,
    tags: ["Next.js", "E-commerce"],
  },
  {
    name: "Wrapped",
    blurb: "A Spotify Wrapped-style year in review, built for me and my friends. It pulls music, gaming, coding and social activity into one interactive recap with shareable image cards.",
    icon: faChartLine,
    tags: ["Web app", "MySQL", "OAuth"],
  },
  {
    name: "Climbing equipment tracker",
    blurb: "Built at The Light to track climbing wall and belay maintenance: daily and weekly checks, expiry dates, which serial number is on which wall, and who changed it. Used by me as Climbing Team Leader and maintenance lead, plus the Leisure Manager and Business Manager.",
    icon: faMountain,
    tags: ["Next.js", "Django", "Audit log"],
  },
  {
    name: "Work tools",
    blurb: "A personal tool that helps me at work, with the day's shifts and how busy it will be at a glance, built for use on my phone.",
    icon: faToolbox,
    tags: ["Web app", "Mobile", "Passkey login"],
  },
];

export type Role = { role: string; org: string; href?: string; period: string; note: string };

export const roles: Role[] = [
  { role: "Duty Manager", org: "Kart Silverstone", period: "Aug 2025 - Present", note: "Run the track and floor day to day. Built an internal tool that links our booking system and sends staff a daily summary." },
  { role: "Marshal trainer and instructor", org: "Kart Silverstone", period: "Aug 2025 - Present", note: "Train marshals, and instruct one-to-one solo coaching sessions." },
  { role: "First aider", org: "Kart Silverstone", period: "Nov 2026 - Present", note: "Qualified in Qualsafe Level 3 First Aid at Work in November 2026." },
  { role: "Marshal and CCTV reviewer", org: "Championship events", period: "2026", note: "Marshalled and reviewed CCTV at EKS, EDKL, MSUK and Club100 events, and was picked as reviewer for the 2026 Rotax International Final." },
  { role: "Event crew", org: "Silverstone", period: "2026", note: "F1 setup and gate security, plus stewarding at ELMs, BRSCC Finals, Ferrari Race Day and the MIA Tech Fair." },
  { role: "Support / Developer", org: "TrackSim", href: "https://tracksim.app", period: "2023 - Present", note: "Handle support tickets and help develop and release bug fixes." },
  { role: "Developer", org: "RedLight Roleplay", href: "https://redlightroleplay.com", period: "2026 - Present", note: "Built a custom police and EMS MDT, a banking system linked to lb-phone, and a self-storage system, all on QBox." },
  { role: "Climbing Team Leader", org: "The Light, Banbury", period: "Jul 2024 - May 2026", note: "Led and instructed all climbing sessions, keeping participants safe and following rescue training protocols. Built a system to track climbing wall and belay maintenance." },
  { role: "Leisure Technician", org: "The Light, Banbury", period: "Apr 2024 - May 2026", note: "Primary technician for the bowling lanes, coordinating site maintenance." },
  { role: "Team Member", org: "The Light, Banbury", period: "Mar 2022 - Apr 2024", note: "Managed leisure bookings and covered bar service and cinema support." },
  { role: "Crew Member", org: "McDonalds", period: "2020 - 2022", note: "Kitchen, drive thru and counter, and training new crew." },
  { role: "Team Member", org: "MFA Bowl", period: "2017 - 2018", note: "Hosted parties and learned to maintain the lanes and machines." },
];

export const skills = ["TypeScript", "Next.js", "React", "Tailwind", "shadcn/ui", "Node.js", "Python / Django", "PHP / Laravel", "MySQL", "PostgreSQL", "Discord.js", "Docker", "Nginx / PM2"];

export type Photo = { src: string; width: number; height: number; event: string; caption: string };

export const gallery: Photo[] = [
  { src: "/images/events/24h-group.jpg", width: 1600, height: 1067, event: "24 hour race", caption: "The whole team at the 24 hour race" },
  { src: "/images/events/f1-group.jpg", width: 1600, height: 900, event: "F1 2026", caption: "Some of the Kart Silverstone team at the main stage, waiting for Chase and Status" },
  { src: "/images/events/lap-of-lights-karts.jpg", width: 900, height: 1600, event: "Lap of Lights 2025", caption: "Karts lined up ahead of the taster sessions" },
  { src: "/images/events/lap-of-lights-night.jpg", width: 1600, height: 900, event: "Lap of Lights 2025", caption: "The track after dark" },
  { src: "/images/events/24h-track.jpg", width: 1600, height: 1200, event: "24 hour race", caption: "Looking over the track from the roof" },
  { src: "/images/events/f1-setup.jpg", width: 1600, height: 900, event: "F1 2026", caption: "Circuit side during event setup" },
  { src: "/images/events/mia-aston.jpg", width: 1600, height: 900, event: "MIA Tech Fair 2026", caption: "Race car on display" },
  { src: "/images/events/mia-touring.jpg", width: 1600, height: 900, event: "MIA Tech Fair 2026", caption: "Touring car on display" },
  { src: "/images/events/mia-kart.jpg", width: 900, height: 1600, event: "MIA Tech Fair 2026", caption: "Jacob Underhill's racing kart on display" },
  { src: "/images/events/mia-dcm.jpg", width: 1600, height: 900, event: "MIA Tech Fair 2026", caption: "Race car on display" },
];

export type PastProject = { name: string; period: string; blurb: string; tags: string[] };

export const pastProjects: PastProject[] = [
  {
    name: "SimulatorHits",
    period: "2020 - 2021",
    blurb:
      "A community-run radio station. I built its API, staff panel and website, and its Discord bot: listener song requests, now playing and schedule, presenter timetable, a knowledge base, support tickets and Discord role sync.",
    tags: ["Laravel", "Node.js", "Discord.js", "REST API"],
  },
  {
    name: "Relaxed Truckers",
    period: "2021 - 2024",
    blurb:
      "A drivers hub for a virtual trucking company: jobs and cargo tracking, events and attendance, leave requests, a gallery and a leaderboard. Plus a Discord bot for tickets, ranks and suggestions.",
    tags: ["Laravel", "Discord.js", "MySQL"],
  },
  {
    name: "TrackSim helper",
    period: "2024",
    blurb:
      "An internal tool for the TrackSim support and dev team. Upload a debug zip from a client and it pulls out the details needed to understand what went wrong.",
    tags: ["Next.js", "TypeScript"],
  },
];
