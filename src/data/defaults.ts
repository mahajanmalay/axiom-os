// ── Malay Mahajan — Real Resume Data ─────────────────────
// Source: Malay's Resume.docx

export const PROFILE = {
  name: "Malay Mahajan",
  handle: "malay_dev",
  title: "Software Engineer & Full-Stack Developer",
  bio: "Building scalable full-stack apps with Angular, React, Node.js & Firebase. Currently pursuing MCA at Sinhgad Institute of Management, Pune. Passionate about clean code, great UX, and shipping products that work.",
  location: "Pune, India",
  email: "malaymahajan.mm@gmail.com",
  phone: "+91 9131280079",
  github: "https://github.com/malay-mahajan",
  linkedin: "https://linkedin.com/in/malay-mahajan",
  hackerrank: "https://www.hackerrank.com/malay_mahajan",
  portfolio: "#",
  uptime_start: new Date().toISOString(),
};

export const EXPERIENCE = [
  {
    company: "Crayod Market Research",
    role: "Software Engineer Intern",
    location: "Pune, India",
    period: "May 2023 – Present",
    highlights: [
      "Assisted in product development using Ionic-Angular, Node.js, and SQL.",
      "Collaborated with cross-functional teams to develop and execute project plans.",
      "Utilized Google Cloud Platform (GCP) for efficient project management.",
      "Contributed to successful application deployment on the Google Play Store.",
    ],
  },
];

export const EDUCATION = [
  {
    institution: "Sinhgad Institute of Management",
    degree: "Master of Computer Application (MCA)",
    location: "Pune, India",
    period: "Nov 2022 – Present",
  },
  {
    institution: "Sinhgad College of Science",
    degree: "Bachelor of Computer Science",
    location: "Pune, India",
    period: "Aug 2019 – Oct 2022",
    grade: "86.45%",
  },
  {
    institution: "St. Xavier's International School",
    degree: "Class 12th",
    location: "Burhanpur, MP, India",
    period: "May 2018 – May 2019",
    grade: "66.16%",
  },
];

export const PROJECTS = [
  {
    id: "bookshelf",
    name: "Bookshelf",
    version: "v1.0.0",
    description: "MEAN stack e-commerce app for book lovers — user accounts, cart management, and seamless book browsing.",
    longDesc: "A full-featured MEAN stack e-commerce application for book enthusiasts. Bookshelf provides a user-friendly interface to explore, purchase, and manage books. Features include user authentication, cart management, order tracking, and an admin panel for inventory management.",
    tech: ["Angular", "Node.js", "Express.js", "MongoDB"],
    status: "RUNNING",
    coverage: 85,
    size: "22.4 MB",
    downloads: "Open Source",
    stars: "4.7",
    apk: null,
    github: "https://github.com/malay-mahajan/bookshelf",
    color: "#00ff88",
  },
  {
    id: "notes-app",
    name: "Notes",
    version: "v1.2.0",
    description: "Cross-platform note-taking app built with Ionic Angular. CRUD functionality + offline-first Ionic Storage.",
    longDesc: "A mobile-first note-taking application built with the Ionic Angular framework. Features full CRUD functionality with seamless offline support via Ionic Storage module. Data is persisted and synchronized across devices, making it reliable even without internet connectivity.",
    tech: ["Ionic", "Angular", "TypeScript", "Ionic Storage"],
    status: "RUNNING",
    coverage: 80,
    size: "18.2 MB",
    downloads: "Open Source",
    stars: "4.5",
    apk: null,
    github: "https://github.com/malay-mahajan/notes",
    color: "#52a8ff",
  },
  {
    id: "social-media-backend",
    name: "Social Media Backend",
    version: "v1.0.0",
    description: "REST API backend for a social platform — user auth, posts, comments, likes, follow/unfollow relationships.",
    longDesc: "A robust backend API for a social media platform built with Node.js, Express.js, and MySQL. Implements user registration & authentication, post creation/deletion, friend-based post visibility, relationship management (follow/unfollow), comments, and likes. Designed with RESTful principles and optimized SQL queries.",
    tech: ["Node.js", "Express.js", "MySQL", "REST API"],
    status: "IDLE",
    coverage: 75,
    size: "8.1 MB",
    downloads: "Open Source",
    stars: "4.4",
    apk: null,
    github: "https://github.com/malay-mahajan/social-media-backend",
    color: "#ffd93d",
  },
  {
    id: "axiom-portfolio",
    name: "AXIOM OS Portfolio",
    version: "v1.0.0",
    description: "This portfolio — built as a fully interactive OS simulation with boot sequence, draggable windows, and live terminal.",
    longDesc: "A one-of-a-kind developer portfolio that simulates a complete operating system in the browser. Features an animated kernel boot sequence, 6 draggable/resizable windows, a live interactive terminal with 10 commands, file manager with download simulation, process manager showing skills as running OS processes, and a Firebase backend.",
    tech: ["Next.js", "TypeScript", "Framer Motion", "Firebase", "GitHub Actions"],
    status: "RUNNING",
    coverage: 100,
    size: "Static Site",
    downloads: "Live",
    stars: "5.0",
    apk: null,
    github: "https://github.com/malay-mahajan/portfolio",
    color: "#ff6b9d",
  },
];

export const SKILLS = [
  { name: "JavaScript",     level: 90, pid: 1001 },
  { name: "TypeScript",     level: 85, pid: 1002 },
  { name: "Angular",        level: 88, pid: 1003 },
  { name: "React.js",       level: 82, pid: 1004 },
  { name: "Node.js",        level: 85, pid: 1005 },
  { name: "Express.js",     level: 83, pid: 1006 },
  { name: "Firebase",       level: 80, pid: 1007 },
  { name: "MySQL / MongoDB", level: 78, pid: 1008 },
  { name: "Ionic",          level: 80, pid: 1009 },
  { name: "AWS / GCP",      level: 70, pid: 1010 },
  { name: "Python",         level: 72, pid: 1011 },
  { name: "Git / GitHub",   level: 88, pid: 1012 },
];

export const CERTIFICATIONS = [
  { name: "JavaScript (Intermediate)", issuer: "HackerRank", link: "https://www.hackerrank.com" },
  { name: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", link: "https://www.freecodecamp.org" },
  { name: "Web Development Masterclass", issuer: "Udemy", link: "https://www.udemy.com" },
];

export const BLOG_POSTS = [
  {
    id: "mean-stack-ecommerce",
    title: "Building a MEAN Stack E-Commerce App from Scratch",
    date: "2026-04-15",
    tags: ["Angular", "Node.js", "MongoDB", "Full-Stack"],
    excerpt: "How I built Bookshelf — a full MEAN stack book store with auth, cart, and admin panel — and what I learned along the way.",
    content: `# Building a MEAN Stack E-Commerce App from Scratch

When I started building Bookshelf, I underestimated how many small decisions compound into a complex system.

## Why MEAN?

MongoDB's flexible schema is perfect for product catalogs that evolve. Express keeps the API layer thin. Angular's structure enforces good component boundaries. Node.js ties it all together with one language end-to-end.

## The Hardest Part: Cart Management

State management for carts is deceptively tricky:
- Guests vs logged-in users
- Persistence across sessions
- Race conditions during checkout

My solution: a cart service in Angular that syncs to MongoDB on every mutation, with optimistic UI updates.

## What I'd Do Differently

1. **Add TypeScript stricter types to the backend** — I started with loose types and paid for it later
2. **Use a queue for order processing** — direct DB writes on checkout don't scale
3. **Write tests first** — integration tests would have caught 80% of the bugs I spent weeks hunting

## Conclusion

Building a full e-commerce app solo taught me more than any tutorial. Ship, break things, fix them.`,
  },
  {
    id: "ionic-offline-first",
    title: "Offline-First Apps with Ionic Storage: What No One Tells You",
    date: "2026-03-10",
    tags: ["Ionic", "Angular", "Mobile", "Offline"],
    excerpt: "Building the Notes app taught me that offline-first is not just a feature — it's an architecture decision you make on day one.",
    content: `# Offline-First Apps with Ionic Storage: What No One Tells You

When I built the Notes app, I assumed offline support would be a weekend feature. It took a month.

## The Core Problem

Most apps treat the network as always-available and bolt on offline support later. This is backwards.

## Ionic Storage: The Good Parts

Ionic Storage abstracts over IndexedDB, WebSQL, and SQLite — giving you a clean key-value API that works everywhere:

\`\`\`typescript
await this.storage.set('notes', serializedNotes);
const notes = await this.storage.get('notes');
\`\`\`

## The Sync Problem

Getting data off-device is easy. Syncing it back when you reconnect is the hard part. My approach:
- Queue all mutations locally
- On reconnect event, flush the queue in order
- Handle conflicts with a "last write wins" strategy (good enough for notes)

## Lessons Learned

- Design your data model for offline first
- Network status is a stream, not a boolean
- Test on throttled 3G, not just WiFi`,
  },
  {
    id: "node-rest-api-design",
    title: "Designing Clean REST APIs with Node.js & Express",
    date: "2026-02-05",
    tags: ["Node.js", "Express.js", "API Design", "Backend"],
    excerpt: "Lessons from building the Social Media Backend — how to structure routes, handle auth, and design for relationships at scale.",
    content: `# Designing Clean REST APIs with Node.js & Express

The Social Media Backend was my most complex Node.js project. Here's what I learned.

## Route Structure

Keep it flat and resource-oriented:

\`\`\`
POST   /auth/register
POST   /auth/login
GET    /posts
POST   /posts
DELETE /posts/:id
POST   /posts/:id/like
GET    /users/:id/followers
POST   /relationships
DELETE /relationships
\`\`\`

## The Relationship Problem

Friend-based post visibility sounds simple but the SQL gets complex fast. Key insight: compute visibility at write time, not read time. Store denormalized data in a \`feed\` table.

## Auth Middleware

Every protected route runs through a single middleware:

\`\`\`javascript
const verify = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json('Unauthorized');
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json('Token invalid');
    req.user = user;
    next();
  });
};
\`\`\`

## What I'd Add Next

- Rate limiting per user
- WebSocket notifications for likes/comments
- Full-text search on posts`,
  },
];

export const APPS_FOR_DOWNLOAD = PROJECTS.filter(p => p.apk !== null);
