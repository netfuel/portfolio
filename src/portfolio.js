import "./styles.css";
import { runLoader } from "./loader.js";
import { redraw } from "./redraws.js";

// ──────────────────────────────────────────────────────────────────────────
// Content — a scroll of pinned panels, present to past. Each panel is one of:
//   intro      · the cover statement
//   study      · a full case study (Context / Approach / The work / Outcome)
//   condensed  · a single-body card
//   index      · an "also shipped" list
//   outro      · closing statement + contact
// `year` is the big readout the left rail shows while a panel is active;
// `tick` is the short label on that panel's rail node. `img` = null draws a
// generative placeholder. Copy uses no em dashes, per the content brief.
// ──────────────────────────────────────────────────────────────────────────
const PANELS = [
  {
    kind: "intro",
    slug: "top",
    tick: "now",
    year: "2000 – 2026",
    era: "",
    title: "Selected work, present to past.",
    hook: "Senior Experience Designer building the places where humans and AI systems meet: developer platforms, agentic extensibility, and generative tools at Adobe.",
    body: "25+ years of shipped work. Scroll to travel it, or use the timeline on the left.",
  },

  // ── Adobe · Extensibility · 2023 – Present ──────────────────────────────
  {
    kind: "study",
    slug: "connectors-ga",
    chapter: "Adobe",
    tick: "2026",
    year: "2026",
    title: "Translate Connectors: Enterprise GA",
    meta: "Adobe Express · Design lead · handed to engineering",
    chip: "governed by default",
    hook: "Who can use a connector, who decides, and what happens when the answer is no.",
    context:
      "Connectors appear straight in the end-user panel, disabled until an admin turns them on. But admins had no page to review them (the Admin Console expected a marketplace listing that does not exist), users saw connectors they could not use, and when access failed, nothing said why. And every enterprise org was being onboarded by hand.",
    approach:
      "Governed by default: a user sees what their admin has configured, and a disabled connector is hidden, not greyed out. I designed details pages that work without a marketplace listing, reachable from the Admin Console and inside Express. Every way access can fail (a personal account, a shared link you cannot use, an org connection that will not connect) gets a plain message and a next step. No silent failures. The org selector appears only when a connector's manifest demands it, and developer credentials are scoped globally or to named organizations, encrypted.",
    work:
      "Four packages handed to engineering: governed visibility and details pages, the full set of access and error states, the org selector, and credential configuration.",
    outcome:
      "It unlocks partner translation services such as XTM and retires the onboarding-by-hand that limited scale. The measure to watch is enterprises enabling connectors without our help. What matters most is the precedent: these governance and credential patterns were drawn once, and future connector types inherit them, MCP included.",
    media: { a: "/images/work/connectors-ga-a.webp", b: "/images/work/connectors-ga-b.webp" },
  },
  {
    kind: "study",
    slug: "playground",
    chapter: "Adobe",
    tick: "2025",
    year: "2024 – 2025",
    title: "In-App Add-on Playground",
    meta: "Adobe Express · Design lead · 4 shipped phases",
    chip: "zero-setup coding, inside the tool",
    hook: "What if trying a platform's APIs took zero setup?",
    context:
      "The first hour of add-on development was setup (install Node, learn a CLI, scaffold a project, wire up a dev server), all before one line of add-on code. That is a lot to ask of someone who is only curious. The wall did not filter out weak developers. It filtered out the ones still deciding, exactly the people Adobe needed.",
    approach:
      "I designed the whole thing for one person. Daksh is a solo developer who has already shipped Figma and Canva plugins and is deciding whether Express is worth his weekend. If it worked for him, it would work. We shipped in phases so engineering always had something real in front of developers: a live editor against the canvas, then saved sessions, then cloud sessions you could share with a link, then a clean exit to the CLI once you outgrow it. The part I care most about is the unglamorous part (telling you before you overwrite your own work, being honest about what autosave is doing, getting your session back when something goes wrong). An in-app IDE earns trust by never losing anything.",
    work:
      "A 29-board journey told through Daksh, designs for every state the playground can be in, and dev specs to WXP engineering, tested with real developers in Phase 2.",
    outcome:
      "The playground became the front door. It is where developers try the SDK before committing to anything, and the foundation we later extended to connectors and the AI assistant. The steepest drop-off on the platform used to be environment setup. Now it is a five-minute first win.",
    media: { a: "/images/work/playground-a.webp", b: "/images/work/playground-b.webp" },
  },
  {
    kind: "study",
    slug: "quickstart",
    chapter: "Adobe",
    tick: "2024",
    year: "2024",
    title: "Project QuickStart",
    meta: "Adobe Express · Design lead · shipped as BETA",
    chip: "an AI pair-programmer for add-ons",
    hook: "Designed to earn trust, not just generate code.",
    context:
      "Adobe had a CodeGen model that could carry the Document API's load, but a model is not a product. Real developers needed a low-stakes way to put it to work, get something useful out of it, and send accuracy signals back to the team training it.",
    approach:
      "I kept Phase 1 narrow on purpose: find out whether the model is accurate on real tasks, and collect structured feedback while we do it. The assistant is a chat with scaffolding. Suggested starter prompts teach the model's range and spare you the blank page. And honesty is the part I insisted on (a persistent note that AI output may be inaccurate, visible processing states, a way to rate every single generation). If you are going to ask people to trust generated code, you have to be plain with them about what it is.",
    work:
      "An end-to-end BETA covering the whole loop, prompt to generation to code applied against the live document to feedback, built with Steph Corrales and DACI-aligned with the CodeGen team.",
    outcome:
      "It let Adobe evaluate its own model with actual add-on developers instead of internal guesses. It was also the first time I designed the thing I now work on every day: AI inside a creative tool, with trust, feedback, and human control built in from the start rather than bolted on later.",
    media: { a: "/images/work/quickstart-a.webp", b: "/images/work/quickstart-b.webp" },
  },
  {
    kind: "study",
    slug: "connectors",
    chapter: "Adobe",
    tick: "2025",
    year: "2024 – 2025",
    title: "Service Connectors & the Developer Panel",
    meta: "Adobe Express · Design lead · Enterprise Alpha to GA",
    chip: "extensibility beyond add-ons",
    hook: "How enterprises plug their own AI services directly into Express.",
    context:
      "Add-ons were never going to be the whole story. Enterprises wanted their own services inside Express (internal translation, rewriting, a custom LLM), and connectors are how that happens, wiring a service straight into the tool. My job was to make building one clear enough that a team could do it without us in the room.",
    approach:
      "The manifest already describes a connector's architecture, so I anchored the UI to it with a WYSIWYG editor instead of inventing a second mental model to keep in sync. Everything else leans on what enterprise developers already know: OAuth, API contracts, versioning. I built for the second hundred connectors rather than the first two, and phased the journey (Learn, Set Up, Build, Test, Validate, Submit) from Enterprise Alpha through Beta to GA. The companion piece is the Developer L1 panel, one launchpad for docs, tools, add-on testing, connector building, and Express MCP, with progressive disclosure so a newcomer is not staring at all of it at once.",
    work:
      "Journey maps and detailed designs: mixed listings, typed playground sessions, publish and private-link views, and the deletion and lifecycle flows developers had waited years for.",
    outcome:
      "One coherent surface where add-ons, connectors, and MCP integrations sit side by side. It is the interaction backbone for Express as it moves from plugins that wait for a click to agents that act on their own.",
    media: { a: "/images/work/connectors-a.webp" },   // slot b is a redraw
  },
  {
    kind: "study",
    slug: "personas",
    chapter: "Adobe",
    tick: "2025",
    year: "2025",
    title: "Persona Definitions for the AI Era",
    meta: "Adobe Developer Experience · Research & design lead",
    chip: "a sixth archetype: the Next-Gen Developer",
    hook: "AI changed who developers are, not just the tools they use. The persona system had to catch up.",
    context:
      "Adobe's developer archetypes were written before AI changed how people build. Not one of them mentioned an AI workflow, which by then was the main way many developers worked, and low-code tools had smudged the lines between the rest. Stale personas are not harmless. They quietly aim your tools, your docs, and your support at people who no longer exist.",
    approach:
      "I ran it as a research program rather than a survey: internal research, external benchmarks, and interviews with experts, stakeholders, and third-party developers. Then I went archetype by archetype and asked what AI had changed about motivation, needs, and pain points. The answer kept pointing at someone who was not on our list. So I added a sixth archetype, the Next-Gen Developer: early in their career, treats AI as a normal part of learning and building, and needs AI-native learning paths, explanations of generated code they can actually trust, and debugging that does not assume ten years of experience.",
    work:
      "A brief, an analysis deck, and a one-pager mapping all six archetypes, written in first person and annotated with what AI changed.",
    outcome:
      "A framework the org can plan against. The playground, the assistant, connectors, and MCP all trace back to a stated AI-era need rather than a hunch, and the thesis is simple: every one of these archetypes is moving toward AI-augmented development.",
    media: {},                                       // both slots are redraws
  },
  {
    kind: "study",
    slug: "first-mile",
    chapter: "Adobe",
    tick: "2025",
    year: "2025",
    title: "First Mile: The Developer's First Hour",
    meta: "Adobe Express · Design lead",
    chip: "metric: time-to-first-build",
    hook: "The first successful build is a design problem.",
    context:
      "New developers were not failing at the hard part. They stalled at the beginning (activating Dev Mode, accepting the Developer Terms of Use, creating a first listing, testing an add-on). Each one small on its own, and all of them together enough to lose people before they ever built anything.",
    approach:
      "Phase 1 went after the three worst frictions: Dev Mode and terms, the first listing, and testing. I held every decision against Adobe's Quality Framework (Useful, Usable, Modern), plus one rule of my own: answer the developer's next question before they have to ask it. And I worked across product, DevRel, and design so the in-app path, the CLI, and the developer console feel like one continuous thing instead of three products that happen to share a login.",
    work:
      "A design brief and detailed designs for the whole path, sign-in to first successful test, across Express, developer.adobe.com, and the CLI.",
    outcome:
      "Fewer dead ends and a shorter road to a build that works. Time-to-first-build is the number we manage against (the before and after are Adobe's to share). Developer experience deserves the same product-grade care as anything with a marketing budget behind it.",
    media: { a: "/images/work/first-mile-a.webp", b: "/images/work/first-mile-b.webp" },
  },
  {
    kind: "study",
    slug: "heuristic-review",
    chapter: "Adobe",
    tick: "2024",
    year: "2024",
    title: "Heuristic Review of the Add-on DX",
    meta: "Adobe Express · Co-lead · 49-page evaluation",
    chip: "measure before you redesign",
    hook: "Before redesigning anything, measure it.",
    context:
      "Adobe wanted an honest read on the add-on developer experience, end to end, and a list of what to fix in the order it should be fixed. Not impressions. Evidence.",
    approach:
      "Six areas, from the add-ons themselves through setup, documentation, submission, and support, scored against six heuristics on a 0 to 4 severity scale. The scale mattered more than it sounds. It forced us to say out loud which problems were worse than the others, which is the part teams usually avoid. Co-authored with Shannon McCready, with the raw notes and scoring published internally so anyone could check our work.",
    work:
      "Scored findings and recommendations specific enough to act on: support templates, add-on deletion, submission notifications, a snippet repository, error documentation, and a real docs process with DevRel.",
    outcome:
      "The verdict was strong, with named gaps. That became the evidence base for First Mile and the playground investment, and several of the recommendations shipped in later cycles.",
    media: {},                                       // both slots are redraws
  },
  {
    kind: "index",
    slug: "adobe-more",
    chapter: "Adobe",
    tick: "2024",
    year: "2024 – 2025",
    title: "Also shipped at Adobe",
    meta: "Adobe Developer Experience",
    items: [
      {
        title: "Vision Sprint 2025",
        note: "Vision lead, with Steph Corrales, for the org's sprint on AI-powered developer experience: export-to-CLI, cloud sessions, a deep-linked playground, and the agentic threads connecting it all.",
      },
      {
        title: "Docs IA & Landing Revamp",
        note: "Restructured developer.adobe.com's information architecture and landing with DevRel: tailored paths for beginner and advanced developers.",
      },
      {
        title: "Add-on UX Guidelines Framework",
        note: "Developer-facing UX guidelines on developer.adobe.com, informed by a competitive audit of Miro, Slack, Canva, and Apple.",
      },
      {
        title: "Firefly + Creative Cloud APIs Microsite",
        note: "Phase-1 marketing and landing for the bundled APIs: definitions, use cases, code samples, lead-gen, shipped for Summit.",
      },
      {
        title: "Project Dragonfly",
        note: "A live Firefly APIs demo for Summit decision-makers: localize, personalize, accelerate merchandising. Generative AI made tangible for the C-suite.",
      },
      {
        title: "Horizon Portal",
        note: "Information-rich views for Adobe's internal engineering platform: customizable widgets, standardized tables, real-time state for deployments and incidents.",
      },
    ],
    media: {},
  },

  // ── ALSAC / St. Jude · 2012 – 2023 ──────────────────────────────────────
  {
    kind: "study",
    slug: "donor-loyalty",
    chapter: "St. Jude",
    tick: "2022",
    year: "2022 – 2023",
    title: "St. Jude Donor Loyalty",
    meta: "ALSAC / St. Jude · Lead design",
    chip: "+22% repeat giving · +5% average gift",
    hook: "Repeat donors were quietly slipping away from a $2.2B mission. The fix was a product, not louder asks.",
    context:
      "People gave once, then drifted. Not because they stopped caring, but because nothing ever told them what their gift actually did. St. Jude was very good at finding new donors and quietly losing them, and with demand still growing, the mission did not need more reach. It needed a reason to come back.",
    approach:
      "The hypothesis was simple: meet one-time digital donors at a few points along a loyalty journey and they will stay for the next one. We built a product that runs quietly behind a donor's profile, showing the tangible impact of every gift through personalized stories, with incentives along the way. I chose prototype discipline over platform ambition (tested as XD prototypes with real people, then the simplest possible version on Adobe Experience Manager). It ran for a full year with more than 30,000 donors, and it opted people out automatically when they stopped engaging.",
    work:
      "Onboarding, dashboard, impact reporting, and education flows, designed, tested, and delivered inside a nonprofit's existing stack.",
    outcome:
      "Repeat donations rose 22% and the average gift grew 5%. The part that stayed with me was the feedback: donors said they felt more valued and more connected, because for the first time they could see what their money did. Philanthropy is a relationship business. Relationships can be designed.",
    media: { a: "/images/work/loyalty.webp" },        // slot b is a redraw
  },
  {
    kind: "study",
    slug: "sequin-forest",
    chapter: "St. Jude",
    tick: "2021",
    year: "2021 – 2022",
    title: "Sequin Forest",
    meta: "ALSAC / St. Jude · Ideation, UX/UI",
    chip: "a surge in donors aged 18 to 35",
    hook: "Younger donors, transparent giving, lower overhead. Blockchain rails offered all three, if the experience could feel human instead of financial.",
    context:
      "St. Jude wanted to reach a younger, tech-comfortable generation the usual channels were not getting to, and trust in blockchain had risen far enough to make a micro-donation platform worth trying. Three things had to be true at once: donors see exactly where their money goes, overhead comes down, and giving stays simple.",
    approach:
      "Small gifts, minimal fees, and every donation written as a transparent, immutable record a donor can follow. The mechanics are financial, so the experience could not be. We made it something you grow instead: badges for milestones, and a sequin forest that fills in as the collective gives, one donation at a time. Crypto underneath, planting something above.",
    work: "The full giving experience, from a first visit to a personal stake in a forest that belongs to everybody.",
    outcome:
      "A surge in giving from 18 to 35 year olds and a sharp drop in administrative overhead. Technology and philanthropy do not merely coexist. They compound.",
    media: { a: "/images/work/sequin-forest.webp", b: "/images/work/sequin-forest-b.webp" },
  },
  {
    kind: "condensed",
    slug: "donation-experience",
    chapter: "St. Jude",
    tick: "2018",
    year: "2018 – 2023",
    title: "The St. Jude Donation Experience",
    meta: "ALSAC / St. Jude · User testing, UX/UI, development",
    chip: "$2.2B mission · five years of iteration",
    hook: "The most important form in childhood cancer. Five years of refinement.",
    body: "stjude.org/donate is where the mission actually gets funded, and I spent five years making that path shorter: user testing, iteration, and a mobile-first rebuild of every step between impulse and impact. New channels followed, from crypto giving to an Amazon storefront, each one a modern surface turned into a way to fund the work.",
    media: { a: "/images/work/donation.webp" },
  },
  {
    kind: "condensed",
    slug: "hall-of-heroes",
    chapter: "St. Jude",
    tick: "2020",
    year: "2019 – 2021",
    title: "Hall of Heroes VR",
    meta: "ALSAC / St. Jude · Ideation, UX design",
    chip: "featured at CES · built with Meta",
    hook: "Walk the halls of St. Jude from anywhere on Earth.",
    body: "Most people will never set foot on campus, and presence is what turns sympathy into commitment. So we built the campus in VR with Meta: donors walk the halls and meet the people who work there. Comfort-first interaction, narrative pacing over spectacle. Featured at CES.",
    media: { a: "/images/work/hall-of-heroes.webp" },
  },
  {
    kind: "index",
    slug: "stjude-more",
    chapter: "St. Jude",
    tick: "2015",
    year: "2012 – 2023",
    title: "Also at St. Jude",
    meta: "Innovation practice",
    items: [
      {
        title: "St. Jude Virtual Tour",
        note: "A virtual walk through the campus most donors will never visit.",
      },
      {
        title: "St. Jude Amazon Merch",
        note: "A branded merchandise storefront: a low-cost way to develop Amazon as a fundraising platform.",
      },
      {
        title: "This Shirt Saves Lives Vending Machine",
        note: "A vending machine that turns a t-shirt into a monthly donor commitment.",
      },
      {
        title: "Immersive Storytelling initiative",
        note: "Kicked off the program that became the VR, AR, and IoT practice behind Hall of Heroes and the Virtual Tour.",
      },
    ],
    media: {},
  },

  // ── The agency years · 2000 – 2012 ──────────────────────────────────────
  {
    kind: "condensed",
    slug: "early-years",
    chapter: "Early",
    tick: "2000",
    year: "2000 – 2012",
    title: "The Early Years",
    meta: "Lokion, SimpleFocus, Hilton · Lead design",
    chip: "new interfaces win by translating trust",
    hook: "Agency work in the years before mobile-first was a strategy.",
    body: "Nokia, FedEx, Hilton, ServiceMaster, Viking, Cellular South, First Tennessee. I led design on Viking's digital ranges, First Tennessee's online banking, and Hilton's Android booking app (one of the first serious ones), drawn for thumbs back when every kilobyte and every keystroke cost something. A luxury stove and a bank taught me the same lesson, and I have never stopped using it: new interfaces do not win by being new. They win by translating trust people already have.",
    media: {},                                       // slot a is a redraw
  },

  {
    kind: "index",
    slug: "principles",
    tick: "ethos",
    year: "2000 – 2026",
    era: "How I work",
    title: "Three principles",
    meta: "Carried from a luxury stove to agentic AI",
    items: [
      {
        title: "Answer the next question before it is asked.",
        note: "Good developer experience is anticipation: every screen already holds the answer to what a developer is about to wonder, whether that is what autosave is doing or what happens after submit.",
      },
      {
        title: "Map where an agent should act, and where it must ask.",
        note: "Software that moves on its own still answers to the person in the loop: confirmation where it matters, autonomy where it earns it.",
      },
      {
        title: "New interfaces win by translating trust.",
        note: "A stove, a bank, a hotel, a model that writes code: people adopt new technology when it carries trust they already have somewhere familiar.",
      },
    ],
    media: {},
  },

  {
    kind: "outro",
    slug: "end",
    tick: "now",
    year: "Today",
    era: "Now",
    title: "The through-line.",
    hook: "I design the moment a person decides to trust a new system, whether that system is a stove, a bank, or an agent that writes code. Twenty-five years in, that moment is still the job.",
    email: "m@ttladner.co",
  },
];

// ── Small DOM helper ──────────────────────────────────────────────────────
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

// ── Generative placeholder — a seeded contour field, in the site language ──
// Deterministic per slug so the art is stable between visits; reads as art
// direction, not absence, until real imagery lands.
const seededRandom = (slug) => {
  let h = 2166136261 >>> 0;
  for (const ch of slug) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    h = Math.imul(h ^ (h >>> 13), 3266489917);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
};

const placeholderSVG = (slug, label) => {
  const rnd = seededRandom(slug);
  const cx = 430 + (rnd() * 160 - 80);
  const cy = 235 + (rnd() * 90 - 45);
  const rot = rnd() * 56 - 28;
  let rings = "";
  for (let k = 0; k < 9; k++) {
    const rx = 44 + k * (32 + rnd() * 10);
    const ry = 19 + k * (16 + rnd() * 6);
    const o = Math.max(0.05, 0.34 - k * 0.033);
    const dash = k % 3 === 2 ? ' stroke-dasharray="2 6"' : "";
    rings +=
      `<ellipse cx="${(cx + (rnd() * 22 - 11) * k).toFixed(1)}" cy="${(cy + (rnd() * 13 - 6.5) * k).toFixed(1)}"` +
      ` rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"` +
      ` transform="rotate(${(rot + k * (rnd() * 6 - 3)).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})"` +
      ` fill="none" stroke="rgba(211,231,79,${o.toFixed(3)})" stroke-width="1"${dash}/>`;
  }
  let dust = "";
  for (let k = 0; k < 26; k++) {
    dust += `<circle cx="${(rnd() * 800).toFixed(0)}" cy="${(rnd() * 480).toFixed(0)}" r="${(rnd() * 1.3 + 0.4).toFixed(2)}" fill="rgba(232,227,214,${(rnd() * 0.18 + 0.06).toFixed(2)})"/>`;
  }
  return (
    `<svg class="ph" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">` +
    `<rect width="800" height="480" fill="#0B0B0E"/>` +
    `<text x="46" y="430" font-family="Pavilion, Georgia, serif" font-size="220" fill="rgba(232,227,214,0.06)">${label}</text>` +
    `<g class="ph__drift">${rings}</g>${dust}</svg>`
  );
};

// Alt text for the real captures. Redraws carry their own aria-label.
const ALT = {
  "connectors-ga:a":
    "Admin governance for connectors: the Admin Console roles table, a role granting specific connectors, the in-panel connector menu, and the details page with Connect and Configure.",
  "connectors-ga:b":
    "End-user and developer trust states: service connected, service down with a retry, access denied with a documentation link, and an API key scoped globally or to specific organizations.",
  "playground:a":
    "The in-app playground: script and add-on panes running live against the Adobe Express canvas, with the console open.",
  "playground:b":
    "Four boards from the 29-board developer journey: the Daksh persona, the playground entry point, a script run filling the canvas, and the phased roadmap.",
  "quickstart:a":
    "The code assistant generating a grid and a circle onto the live document, including a task it could not generate.",
  "quickstart:b":
    "Line-level error reporting in the edit dialog, and the rating form attached to every generation.",
  "connectors:a":
    "One developer panel in Adobe Express holding add-ons and connectors side by side.",
  "first-mile:a":
    "Enabling dev mode: the Adobe Developer Terms of Use gate inside Adobe Express.",
  "first-mile:b":
    "The CLI, the Adobe sign-in and the permissions wall, designed as one path rather than three products.",
  "donor-loyalty:a":
    "The donor loyalty product running behind a supporter's profile, showing the impact of their gift.",
  "sequin-forest:a":
    "The virtual sequin forest, grown one micro-donation at a time.",
  "donation-experience:a":
    "stjude.org/donate, rebuilt mobile first across five years of testing and iteration.",
  "hall-of-heroes:a":
    "Hall of Heroes: walking the St. Jude campus in VR, built with Meta and shown at CES.",
  "sequin-forest:b":
    "Claiming and customizing a sequin, the mechanic that turns a donation into a place in the forest.",
};

// Visible captions for captures whose story is not legible at page scale.
// A caption names what the reader is looking at so a detail (a generated
// green circle, a permissions wall) reads as evidence rather than a glitch.
const CAPS = {
  "connectors-ga:a":
    "Governed by default: the role that turns a connector on, the permissions behind it, and a details page with no marketplace listing.",
  "connectors-ga:b":
    "Clarity over dead ends: connected, down with a retry, denied with a next step. Credentials scoped so a key has a blast radius an admin can reason about.",
  "playground:b":
    "Four of 29 journey boards: the persona, the entry point, a script run against the live canvas, and the phased road to what shipped.",
  "quickstart:a":
    "The assistant at work: a generated 4x4 grid, a green circle drawn onto the live document, and one task it refused, with the refusal stated plainly.",
  "quickstart:b":
    "Trust surfaces: line-level edits on generated code, and the rating form attached to every generation.",
  "connectors:a":
    "Detailed design: the unified integrations surface. Add-ons and connectors share one home; placeholder marks show where developer-supplied art lands.",
  "first-mile:a":
    "The wall, as shipped: Dev Mode gated behind the Developer Terms of Use, the first moment First Mile redesigned.",
  "first-mile:b":
    "Before: three products sharing a login. The CLI, Adobe sign-in, and the permissions wall, redrawn as one continuous path.",
};

// Media band, 16:9, interspersed in the reading flow. A slot is one of three
// things, in this order: a redraw (inline SVG, drawn in the site's own type
// and palette because the source is a white slide), a real capture cropped
// from the design files, or the generative placeholder that stands in until
// one of those lands.
const buildMedia = (panel, slot = "a") => {
  const media = el("figure", "panel__media");

  const art = redraw(panel.slug, slot);
  if (art) {
    media.classList.add("panel__media--redraw");
    media.innerHTML = art;
    return media;
  }

  const src = (panel.media && panel.media[slot]) || null;
  if (src) {
    media.classList.add("panel__media--shot");
    let visual;
    if (/\.(mp4|webm)$/i.test(src)) {
      // A motion capture: drop an .mp4/.webm into /images/work and point a
      // slot at it. Muted, looping, and inert, like a living screenshot.
      visual = document.createElement("video");
      visual.src = src;
      visual.muted = true;
      visual.loop = true;
      visual.autoplay = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      visual.playsInline = true;
      visual.preload = "metadata";
      visual.setAttribute(
        "aria-label",
        ALT[panel.slug + ":" + slot] || `${panel.title}, project capture`
      );
    } else {
      visual = document.createElement("img");
      visual.src = src;
      visual.alt = ALT[panel.slug + ":" + slot] || `${panel.title}, project imagery`;
      visual.loading = "lazy";
      visual.decoding = "async";
      visual.draggable = false;
    }
    media.append(visual);
    const cap = CAPS[panel.slug + ":" + slot];
    if (cap) {
      media.classList.add("panel__media--captioned");
      media.append(el("figcaption", "panel__media-cap", cap));
    }
    return media;
  }

  media.classList.add("panel__media--ph");
  const seed = slot === "a" ? panel.slug : `${panel.slug}-${slot}`;
  media.innerHTML = placeholderSVG(seed, panel.tick);
  media.append(el("figcaption", "panel__media-note", "[ imagery in production ]"));
  return media;
};

// ── Beats of a case study ─────────────────────────────────────────────────
const BEATS = [
  ["context", "Context"],
  ["approach", "Approach"],
  ["work", "The work"],
  ["outcome", "Outcome"],
];

const buildHead = (panel) => {
  const head = el("header", "panel__head");
  if (panel.meta) head.append(el("p", "panel__eyebrow", panel.meta));
  head.append(el("h2", "panel__title", panel.title));
  if (panel.hook) head.append(el("p", "panel__hook", panel.hook));
  return head;
};

const CHAPTER_LABEL = {
  Adobe: "Adobe · Extensibility",
  "St. Jude": "ALSAC / St. Jude",
  Early: "Agency years",
};

const buildPanel = (panel, index) => {
  const section = el("section", `panel panel--${panel.kind}`);
  section.dataset.index = String(index);
  section.dataset.slug = panel.slug;
  section.dataset.year = panel.year || "";
  section.dataset.era = panel.era || CHAPTER_LABEL[panel.chapter] || "";
  section.id = "p-" + panel.slug;
  const inner = el("div", "panel__inner");

  if (panel.kind === "intro") {
    inner.classList.add("panel__inner--center");
    const head = el("header", "panel__head");
    head.append(
      // The intro statement is the page's one h1; every panel title below is an h2
      el("h1", "panel__title panel__title--display", panel.title),
      el("p", "panel__hook panel__hook--lead", panel.hook)
    );
    if (panel.body) head.append(el("p", "panel__body", panel.body));
    if (panel.proof) head.append(el("p", "panel__proof", panel.proof));
    inner.append(head);
    section.append(inner);
    return section;
  }

  if (panel.kind === "outro") {
    inner.classList.add("panel__inner--center");
    const head = el("header", "panel__head");
    head.append(
      el("h2", "panel__title panel__title--display", panel.title),
      el("p", "panel__hook panel__hook--lead", panel.hook)
    );
    const contact = el("div", "outro__contact");
    const mail = el("a", "outro__mail", panel.email);
    mail.href = "mailto:" + panel.email;
    contact.append(mail);
    const links = el("nav", "outro__links");
    links.innerHTML =
      '<a href="/cv.html">Read the CV</a>' +
      '<a href="https://www.linkedin.com/in/mattladner/" target="_blank" rel="noreferrer noopener">LinkedIn</a>' +
      '<a href="https://mattladner.medium.com/" target="_blank" rel="noreferrer noopener">Writing</a>' +
      '<a href="/">Home</a>';
    contact.append(links);
    head.append(contact);
    inner.append(head);
    section.append(inner);
    return section;
  }

  // study / condensed / index are light cards; media is woven through the text
  inner.classList.add("panel__card");
  inner.append(buildHead(panel));

  if (panel.kind === "study") {
    const mkBeat = (key, label) => {
      if (!panel[key]) return null;
      const beat = el("div", "beat");
      beat.append(
        el("p", "beat__label", label),
        el("p", "beat__text", panel[key])
      );
      return beat;
    };
    const context = mkBeat("context", "Context");
    const approach = mkBeat("approach", "Approach");
    const work = mkBeat("work", "The work");
    const outcome = mkBeat("outcome", "Outcome");
    if (context) inner.append(context);
    inner.append(buildMedia(panel, "a"));
    if (approach) inner.append(approach);
    if (work) inner.append(work);
    inner.append(buildMedia(panel, "b"));
    if (outcome) inner.append(outcome);
  } else if (panel.kind === "condensed") {
    inner.append(el("p", "panel__lead", panel.body), buildMedia(panel, "a"));
  } else if (panel.kind === "index") {
    const ul = el("ul", "panel__index");
    panel.items.forEach((it) => {
      const li = el("li", "index-item");
      li.append(
        el("h3", "index-item__title", it.title),
        el("p", "index-item__note", it.note)
      );
      ul.append(li);
    });
    inner.append(ul);
  }

  section.append(inner);
  return section;
};

// ── Left timeline rail: readout + one node per panel + moving marker ───────
const buildRail = (mount) => {
  const readout = el("div", "rail__readout");
  readout.append(el("span", "rail__era", PANELS[0].era || ""));
  readout.append(el("span", "rail__year", PANELS[0].year || ""));

  const line = el("div", "rail__line");
  line.append(el("span", "rail__serif rail__serif--top"));
  line.append(el("span", "rail__serif rail__serif--bottom"));
  const marker = el("span", "rail__marker");
  line.append(marker);

  const nodes = el("div", "rail__nodes");
  const n = PANELS.length;
  PANELS.forEach((panel, i) => {
    const node = el("button", "rail__node" + (i === 0 ? " is-active" : ""));
    node.type = "button";
    node.dataset.index = String(i);
    node.style.top = ((i / (n - 1)) * 100).toFixed(3) + "%";
    node.setAttribute("aria-label", panel.title);
    node.append(el("span", "rail__dot"));
    node.append(el("span", "rail__tick", panel.title));
    nodes.append(node);
  });
  line.append(nodes);

  mount.append(readout, line);
};

const buildDOM = () => {
  const panels = document.getElementById("panels");
  const rail = document.getElementById("rail");
  if (!panels || !rail) return;
  PANELS.forEach((panel, i) => panels.append(buildPanel(panel, i)));
  buildRail(rail);
};

const init = () => {
  buildDOM();

  // Reuse the homepage's dust-and-light background (no word cloud / title).
  // It fades itself in when it arrives and never gates the loader.
  import("./atmosphere.js").then((m) => m.initAtmosphere());

  // Same preloader, waiting on type alone (capped), then hand off into the scroll
  const type = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]);
  runLoader([type]).then(() => {
    import("./portfolio-scroll.js").then((m) => m.initPortfolioScroll());
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

export { PANELS };
