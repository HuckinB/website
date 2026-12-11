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
    { label: "LinkedIn", href: "https://www.linkedin.com/in/huckinb/", icon: "linkedin" },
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

export type Link = { label: string; href: string };
export type Role = { role: string; period?: string; note: string; links?: Link[] };
export type RoleGroup = { org: string; href?: string; period: string; roles: Role[] };

export const roleGroups: RoleGroup[] = [
  {
    org: "Silverstone",
    href: "https://www.silverstone.co.uk",
    period: "Aug 2025 - Present",
    roles: [
      { role: "Duty Manager", period: "Aug 2025 - Present", note: "Run the track and floor day to day: typically 20-30 staff, 10-25 sessions and around 300 guests a day. Built an internal tool that links to our booking system, pulls in the day's sessions and builds a spreadsheet, which the team then fills in with the actual start times and the Race Director for each session.", links: [{ label: "Kart Silverstone", href: "https://www.kart.silverstone.co.uk" }] },
      { role: "Marshal trainer and instructor", period: "Aug 2025 - Present", note: "Train marshals, and instruct one-to-one solo coaching sessions." },
      { role: "First aider", period: "Nov 2026 - Present", note: "Qualified in Qualsafe Level 3 First Aid at Work in November 2026." },
      { role: "Race official and steward", period: "2026", note: "Marshalled and worked as a race official and steward, reviewing incidents, at EKS, EDKL (England Deaf Karting League), MSUK and Club100 events. Picked as incident reviewer for the 2026 Rotax International Final.", links: [{ label: "Elite Karting Series", href: "https://elitekartingseries.co.uk" }, { label: "England Deaf Karting Association", href: "https://edka.org.uk" }, { label: "Motorsport UK", href: "https://www.motorsportuk.org" }, { label: "Club100", href: "https://club100.co.uk" }, { label: "Rotax Racing Club Finals", href: "https://www.rotax-racing.com/news/rotax-racing-club-finals-and-team-trophy-2026" }] },
      { role: "Event crew", period: "2026", note: "F1 setup and gate security, plus stewarding at ELMs, BRSCC Finals, Ferrari Race Day and the MIA Tech Fair.", links: [{ label: "ELMS", href: "https://www.europeanlemansseries.com" }, { label: "BRSCC", href: "https://www.brscc.co.uk" }] },
    ],
  },
  {
    org: "TrackSim",
    href: "https://tracksim.app",
    period: "2023 - Present",
    roles: [{ role: "Support / Developer", note: "Handle support tickets and help develop and release bug fixes." }],
  },
  {
    org: "RedLight Roleplay",
    href: "https://redlightroleplay.com",
    period: "2026 - Present",
    roles: [{ role: "Developer", note: "Built a custom police and EMS MDT, a banking system linked to lb-phone, and a self-storage system, all on QBox." }],
  },
  {
    org: "Kartify",
    href: "https://kartify.live",
    period: "Oct 2024 - Present",
    roles: [{ role: "Project founder / developer", note: "Design and build the full-stack platform for logging and analysing karting performance, with integrations for TeamSport, AlphaTiming, Discord and YouTube. Run the infrastructure on Docker, Redis, PostgreSQL and Cloudflare, and lead product direction with a small team." }],
  },
  {
    org: "The Light, Banbury",
    period: "Mar 2022 - May 2026",
    roles: [
      { role: "Climbing Team Leader", period: "Jul 2024 - May 2026", note: "Led and instructed all climbing sessions, keeping participants safe and following rescue training protocols. Built a system to track climbing wall and belay maintenance." },
      { role: "Climbing cover, Huddersfield", period: "Aug 2025", note: "Sent to our Huddersfield venue for two weeks to cover climbing leadership when daily documentation wasn't being done. Wrote the daily sign-off sheets, weekly sheets and compliance forms, and trained the climbing team on using them and on how to carry out the weekly safety checks, plus assistant managers on the key points they needed. Ran an advanced training day with Hangfast, the company that built the walls, covering further safety checks and rescue drills. Raised several defective walls and took the worst out of action, then helped Hangfast repair them while they were on site." },
      { role: "Leisure Technician", period: "Apr 2024 - May 2026", note: "Primary technician for the bowling lanes, coordinating site maintenance." },
      { role: "Highly Skilled Team Member", period: "Feb 2024 - Apr 2024", note: "Managed leisure-activity bookings and covered bar service and cinema support." },
      { role: "Experienced Team Member", period: "Mar 2022 - Feb 2024", note: "Managed leisure-activity bookings and covered bar service and cinema support." },
    ],
  },
  { org: "McDonalds", period: "Oct 2020 - Mar 2022", roles: [{ role: "Crew Member", note: "Kitchen, drive thru and counter, and training new crew." }] },
  { org: "MFA Bowl", period: "2017 - 2018", roles: [{ role: "Team Member", note: "Hosted parties and learned to maintain the lanes and machines." }] },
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
    period: "2021 - 2025",
    blurb:
      "A community-run radio station. I built its API, staff panel and website, and its Discord bot: listener song requests, now playing and schedule, presenter timetable, a knowledge base, support tickets and Discord role sync. We closed the station in 2025 as running costs rose and funding ran out.",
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
