import { LINKS } from "@/lib/portfolioContent";

/**
 * Case studies and projects for the "Case Studies and Projects" window.
 * Each entry draws a PostHog blog-style card: a coloured cover with a
 * headline (one phrase highlighted), then title, summary and a meta line.
 * Clicking a card opens the full write-up in the same window.
 */

export type WorkKind = "case-study" | "project";

export type WorkCover = {
  /** Headline on the cover, split so the middle phrase can be highlighted */
  before: string;
  highlight: string;
  after?: string;
  /** Small label bottom-left of the cover (PostHog puts the author here) */
  label: string;
  /** Illustration bottom-right of the cover */
  art?: string;
  theme: "cream" | "mint" | "coral" | "sage" | "teal";
};

export type WorkBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string };

export type WorkEntry = {
  id: string;
  kind: WorkKind;
  title: string;
  summary: string;
  tags: string[];
  cover: WorkCover;
  sections: { heading?: string; blocks: WorkBlock[] }[];
  links?: { label: string; href: string }[];
};

export const WORK: WorkEntry[] = [
  // Case studies
  {
    id: "cs-blink",
    kind: "case-study",
    title: "Growing BlinkMoney from 500 to 10K+ downloads",
    summary:
      "Campaigns, SEO and a free health-check tool that reached 500K+ views, then fixing where users dropped off.",
    tags: ["Growth", "Product"],
    cover: {
      before: "Growing a fintech app",
      highlight: "20×",
      after: "in five months",
      label: "BlinkMoney · AI Product Intern",
      art: "/illustrations/experience-hero.png",
      theme: "cream",
    },
    sections: [
      {
        blocks: [
          {
            type: "p",
            text: "BlinkMoney is an Indian fintech app for investments and loans against mutual funds. I joined in its early days as an AI Product Intern.",
          },
        ],
      },
      {
        heading: "Problem",
        blocks: [
          {
            type: "p",
            text: "The app had about 500 downloads. There was little awareness, no repeatable growth engine, and user communication and design review were manual.",
          },
        ],
      },
      {
        heading: "What I did",
        blocks: [
          {
            type: "list",
            items: [
              "Ran marketing campaigns and owned SEO content, working with the agency Rocket SEO, so the app had organic discovery instead of only paid or manual outreach.",
              "Built a financial health-check tool on my own. It reached 500K+ views and worked as a top-of-funnel hook.",
              "Built Google Analytics-triggered workflows that send personalised messages based on what users do in the app, replacing manual outreach.",
              "Collected user feedback to find where people dropped off, then improved the key journeys and the copy on those screens.",
              "Built Vishwakarma, an internal AI tool that reviews product screens and sped up design review.",
            ],
          },
        ],
      },
      {
        heading: "Result",
        blocks: [
          {
            type: "callout",
            title: "20× downloads",
            text: "Downloads grew from 500 to 10K+, and the health-check tool reached 500K+ views.",
          },
          {
            type: "p",
            text: "Growth and product turned out to be the same loop: remove friction, give people a useful first win, then message them when the data says they stalled.",
          },
        ],
      },
    ],
    links: [{ label: "blinkmoney.in", href: "https://www.blinkmoney.in/" }],
  },
  {
    id: "cs-ai",
    kind: "case-study",
    title: "Applied AI that ops teams actually finish",
    summary:
      "Agent-assisted workflows that sales and product teams complete, not just watch once in a demo.",
    tags: ["Applied AI", "GTM"],
    cover: {
      before: "Applied AI that ops teams",
      highlight: "actually finish",
      label: "Applied AI · GTM",
      art: "/claude-mascot/flag.svg",
      theme: "mint",
    },
    sections: [
      {
        heading: "Problem",
        blocks: [
          {
            type: "p",
            text: "AI demos win meetings, but ops tools win weeks. The gap is trust, review loops, and a clear handoff back into Clay, HubSpot or the CRM.",
          },
        ],
      },
      {
        heading: "Approach",
        blocks: [
          {
            type: "list",
            items: [
              "Keep a human in the loop where judgment matters.",
              "Produce structured outputs that land in the GTM systems teams already use.",
              "Instrument the workflow so you can see where the agent stalls.",
            ],
          },
          {
            type: "callout",
            title: "Lesson",
            text: "Solve the messy handoff first. Model quality doesn't matter if nobody finishes the run.",
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          {
            type: "p",
            text: "Faster research-to-outreach loops with fewer copy-paste steps. It's a pattern I reuse across applied AI work, including the review pipelines at Parsewave.",
          },
        ],
      },
    ],
  },
  {
    id: "cs-portfolio",
    kind: "case-study",
    title: "Building a Mac portfolio that feels native",
    summary:
      "Turning a personal site into a macOS desktop without making it a gimmick.",
    tags: ["Product", "Frontend"],
    cover: {
      before: "A portfolio that",
      highlight: "feels native",
      label: "Product · Frontend",
      art: "/claude-mascot/confetti.svg",
      theme: "teal",
    },
    sections: [
      {
        heading: "Problem",
        blocks: [
          {
            type: "p",
            text: "Most engineer portfolios look the same: a hero, some cards and a resume PDF. I wanted something that shows craft the moment you land, and still works on a phone.",
          },
        ],
      },
      {
        heading: "Approach",
        blocks: [
          {
            type: "list",
            items: [
              "Desktop shell first: menu bar, dock, folders and real windows you can drag, resize and stack.",
              "Apps that earn their place, with no dead buttons.",
              "Section windows styled after PostHog's docs and pricing pages.",
              "On phones, full-screen windows with a section tab bar instead of a squashed desktop.",
            ],
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          {
            type: "p",
            text: "A portfolio that reads as a product demo, with the source on GitHub.",
          },
        ],
      },
    ],
    links: [{ label: "GitHub repo", href: LINKS.portfolioRepo }],
  },

  // Projects
  {
    id: "proj-portfolio",
    kind: "project",
    title: "Portfolio desktop",
    summary:
      "This site: a macOS-style desktop with real apps, Spotlight, notifications and a walking Claude mascot.",
    tags: ["Next.js", "React", "GSAP"],
    cover: {
      before: "A Mac desktop",
      highlight: "in the browser",
      label: "Next.js · React · GSAP",
      art: "/icons/dock/claude.png",
      theme: "coral",
    },
    sections: [
      {
        heading: "What shipped",
        blocks: [
          {
            type: "list",
            items: [
              "Menu bar, desktop folders and draggable, resizable windows",
              "Apps with real behaviour: Notes, Gmail, Spotify",
              "Spotlight search, Notification Centre and UI sounds",
              "Full-screen windows with a tab bar on phones",
            ],
          },
        ],
      },
      {
        heading: "Stack",
        blocks: [
          {
            type: "list",
            items: [
              "Next.js, React, TypeScript",
              "GSAP and Motion for animation",
              "Web Audio for soft UI feedback",
            ],
          },
        ],
      },
    ],
    links: [{ label: "GitHub repo", href: LINKS.portfolioRepo }],
  },
  {
    id: "proj-health",
    kind: "project",
    title: "Financial health-check tool",
    summary:
      "A free tool that assesses a user's financial stability. It reached 500K+ views and brought people into BlinkMoney.",
    tags: ["Growth", "Product"],
    cover: {
      before: "",
      highlight: "500K+ views",
      after: "from one free tool",
      label: "BlinkMoney",
      art: "/icons/experience/blinkmoney.svg",
      theme: "sage",
    },
    sections: [
      {
        blocks: [
          {
            type: "p",
            text: "I built this tool on my own at BlinkMoney. It assesses a user's financial stability and gives them something useful before asking them to download the app.",
          },
          {
            type: "callout",
            title: "Why it worked",
            text: "It was a top-of-funnel hook: people came for a free answer about their finances, and some stayed for the app.",
          },
        ],
      },
    ],
  },
  {
    id: "proj-vishwakarma",
    kind: "project",
    title: "Vishwakarma",
    summary:
      "An internal AI tool that reviews product screens, so design review and iteration move faster.",
    tags: ["Applied AI", "Design"],
    cover: {
      before: "An AI that",
      highlight: "reviews screens",
      label: "BlinkMoney · Internal tool",
      art: "/claude-mascot/gym.svg",
      theme: "mint",
    },
    sections: [
      {
        blocks: [
          {
            type: "p",
            text: "Vishwakarma is an AI tool I built at BlinkMoney. It reviews product screens, which sped up design review and iteration for the team.",
          },
        ],
      },
    ],
  },
  {
    id: "proj-experiments",
    kind: "project",
    title: "Experiments",
    summary:
      "Motion, Web Audio and agent UX sketches: short loops that teach something before they become a feature.",
    tags: ["Prototypes", "Motion", "AI UX"],
    cover: {
      before: "Small bets in",
      highlight: "motion and sound",
      label: "Prototypes",
      art: "/icons/dock/github.png",
      theme: "cream",
    },
    sections: [
      {
        heading: "Themes",
        blocks: [
          {
            type: "list",
            items: [
              "Interaction and micro-animation",
              "Sound as interface feedback",
              "Applied AI and agent UX",
            ],
          },
          {
            type: "callout",
            title: "Rule",
            text: "Ship ugly if it works. Pretty comes after the lesson.",
          },
        ],
      },
    ],
    links: [{ label: "github.com/shiavm006", href: LINKS.github }],
  },
];

/** Rough reading time from the write-up text, at 200 words a minute. */
export function readMinutes(entry: WorkEntry): number {
  const text = entry.sections
    .flatMap((s) =>
      s.blocks.map((b) =>
        b.type === "list" ? b.items.join(" ") : `${"title" in b ? b.title : ""} ${b.text}`,
      ),
    )
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
