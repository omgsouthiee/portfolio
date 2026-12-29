// Generated from the portfolio's existing public data files.
export const data = {
  "config": {
    "name": "Osagie Peter Uduebor",
    "handle": "lowbudget_dev",
    "wordmark": "OSAGIE UDUEBOR",
    "role": "Multidisciplinary Product Builder · Web Developer · Technology Researcher · Entrepreneur",
    "tagline": "Building digital products. Exploring technology. Turning ideas into systems.",
    "location": "Lagos, Nigeria",
    "email": "osagieuduebor6@gmail.com",
    "bioShort": "I research, design, and develop digital products across web development, AI automation, SaaS, healthcare technology, and entrepreneurship — building systems that work beyond a demo.",
    "bioLong": "I am an independent, multidisciplinary builder. My work spans website and full-stack development, software and AI automation, SaaS and digital products, open-source technology research, healthcare knowledge infrastructure, business development, game development, and international education intelligence. I research before reinventing, solve actual problems, and develop systems designed to operate beyond a demonstration.",
    "socials": {
      "github": "https://github.com/",
      "x": "https://x.com/lowbudget_dev",
      "telegram": "http://t.me/lowbudgetdev",
      "whatsapp": "https://wa.me/message/T76PCTzFG3UVB1",
      "linkedin": "",
      "email": "mailto:osagieuduebor6@gmail.com"
    },
    "profileImage": "assets/images/avatar.jpg",
    "coverImage": "assets/images/banner.jpg",
    "accent": "#000000",
    "updatedAt": null
  },
  "categories": [
    {
      "key": "web",
      "label": "Website & Full-Stack"
    },
    {
      "key": "software",
      "label": "Software"
    },
    {
      "key": "ai",
      "label": "AI & Automation"
    },
    {
      "key": "saas",
      "label": "SaaS & Products"
    },
    {
      "key": "healthcare",
      "label": "Healthcare Technology"
    },
    {
      "key": "research",
      "label": "Research & Intelligence"
    },
    {
      "key": "entrepreneurship",
      "label": "Entrepreneurship & Commerce"
    },
    {
      "key": "gaming",
      "label": "Game Development"
    },
    {
      "key": "edtech",
      "label": "Education Technology"
    }
  ],
  "projects": [
    {
      "slug": "dusk-and-dew",
      "title": "DUSK & DEW",
      "categories": [
        "web",
        "entrepreneurship"
      ],
      "status": "In progress",
      "year": "2024–",
      "featured": true,
      "summary": "A premium cosmetics e-commerce platform with a server-rendered storefront, inventory management, customer accounts, reservations, payment integration, and a Founder Console.",
      "problem": "Independent beauty brands need more than a template storefront. They need a dependable commerce system: accurate inventory, accountable customer accounts, reservation handling, and an owner-facing console that reflects real operations rather than a demo.",
      "vision": "A refined, minimal commerce experience — monochrome details, a sun-and-moon insignia, and a backend the founder can actually run the business from.",
      "research": "Digital business infrastructure covering storefront, inventory, accounts, payments, reservations, administrative controls, analytics, and email systems. Paired with brand and regulatory research (NAFDAC, GMP, stability testing, PET/ISO 11930, Certificates of Analysis, manufacturer evaluation, MOQs).",
      "architecture": "Server-rendered storefront layered over a database with authentication, an orders/reservations model, a payments-integration boundary, and an administrative dashboard (Founder Console) for inventory and operations.",
      "stack": [
        "Server-rendered storefront",
        "Relational database",
        "Authentication & sessions",
        "Payments API",
        "Admin dashboard",
        "Email/notification system"
      ],
      "features": [
        "Responsive, server-rendered storefront",
        "Inventory and catalog management",
        "Customer accounts and authentication",
        "Reservations and order handling",
        "Payment integration",
        "Founder Console for operations and analytics"
      ],
      "challenges": "Keeping the storefront fast while the Founder Console stays fully featured; modeling reservations and inventory state cleanly; payment-integration correctness and session security.",
      "results": [
        "Working commerce architecture with storefront and admin surfaces",
        "Brand system (sun-and-moon insignia, monochrome detailing, 30 ml serum packaging direction)"
      ],
      "statusNote": "Website and commerce infrastructure are in active development. Brand and regulatory research are underway; manufacturing and retail launch are not claimed as completed.",
      "roadmap": [
        "Complete checkout and payment flows",
        "Harden the Founder Console",
        "Manufacturer evaluation and stability testing",
        "Controlled launch"
      ],
      "links": {
        "repo": "",
        "live": ""
      },
      "tags": [
        "E-commerce",
        "Brand",
        "Cosmetics"
      ]
    },
    {
      "slug": "merit",
      "title": "MERIT",
      "categories": [
        "saas",
        "web"
      ],
      "status": "In progress",
      "year": "2025–",
      "featured": true,
      "summary": "A privacy-focused feedback and review SaaS. Pilot at merit-olive.vercel.app. Lineage from ReviewLoop.",
      "problem": "Most feedback tools trade user privacy for convenience. MERIT explores a privacy-conscious model for collecting feedback, managing reviews, and surfacing organizational insight without unnecessary data collection.",
      "vision": "A calm, understated feedback product — black and white accents — where privacy is the default and AI assists rather than exploits.",
      "research": "Authentication architecture (Better Auth), Vercel deployment mechanics, captcha integration investigations, and Groq AI integration research for assisted functionality.",
      "architecture": "Next.js application deployed on Vercel, with Better Auth for authentication, a feedback/review data model, and an AI-assistance boundary researched via Groq.",
      "stack": [
        "Next.js",
        "Vercel",
        "Better Auth",
        "Captcha (investigated)",
        "Groq AI (researched)",
        "GitHub PRs"
      ],
      "features": [
        "Privacy-conscious feedback collection",
        "Feedback and review management",
        "Review workflows",
        "Organizational insight views",
        "AI-assisted functionality (research stage)"
      ],
      "challenges": "Authentication and Vercel integration edge cases; balancing privacy with useful analytics; deciding which AI features are worth building versus researching.",
      "results": [
        "Active pilot deployment (merit-olive.vercel.app)",
        "Authentication system implemented with Better Auth",
        "Product architecture and design direction established"
      ],
      "statusNote": "Active product development. Authentication and architecture are real; not all proposed AI and analytics functionality is operational yet.",
      "roadmap": [
        "Resolve remaining auth/Vercel blockers",
        "Ship core review workflows",
        "Validate AI-assisted features",
        "Privacy review and hardening"
      ],
      "links": {
        "repo": "",
        "live": "https://merit-olive.vercel.app"
      },
      "tags": [
        "SaaS",
        "Privacy",
        "Feedback",
        "Next.js"
      ]
    },
    {
      "slug": "syncral",
      "title": "SYNCRAL",
      "categories": [
        "ai",
        "software"
      ],
      "status": "In progress",
      "year": "2023–",
      "featured": true,
      "summary": "An AI-assisted content production and publishing automation platform. Formerly YAPSPAWN (capredbeard08/YAPSPAWN).",
      "problem": "Creators spend excessive time finding interesting moments in videos, editing clips, writing captions and metadata, and managing publishing across platforms.",
      "vision": "A YouTube-first application that automates much of the clip-production pipeline: select creators, generate 6–8 clips per source video, auto-edit, caption, and publish on a controlled schedule — with a human preview and approval step.",
      "research": "Autonomous operating mode with user-selected creators and channels, broad content territory, duplicate-output prevention, preview-before-publish, and user-controlled scheduling with initial permission before platform actions.",
      "architecture": "Android client + backend services, Google OAuth, YouTube connectivity, Google Cloud configuration, Render deployment, GitHub development, and APK signing with fingerprint consistency.",
      "stack": [
        "Android",
        "Backend services",
        "Google OAuth",
        "YouTube API",
        "Google Cloud",
        "Render",
        "GitHub",
        "APK signing"
      ],
      "features": [
        "YouTube-first ingestion of selected channels",
        "Automated clip detection and editing (~6–8 per source)",
        "Auto captions, descriptions, and tags",
        "Duplicate-output prevention",
        "Preview before publication",
        "User-controlled publishing schedule",
        "Initial permission before platform actions"
      ],
      "challenges": "YouTube connectivity and quota handling; APK signing and fingerprint consistency across builds; reliable automated video processing; build and regression stability.",
      "results": [
        "Significant implementation completed",
        "Successful YouTube connectivity achieved",
        "Passing build milestones",
        "APK fingerprint preserved: DD:BF:1C:C5:20:00:7D:71:E6:1F:0A:7B:8B:7C:12:F3:0B:BA:32:1A"
      ],
      "statusNote": "Significant implementation completed. Remaining production functionality (end-to-end autonomous publishing at scale) should be verified before being described as fully operational.",
      "roadmap": [
        "Verify end-to-end publishing flow",
        "Improve clip-selection quality",
        "Strengthen duplicate-prevention",
        "Expand platform connectors beyond YouTube"
      ],
      "links": {
        "repo": "https://github.com/capredbeard08/YAPSPAWN",
        "live": ""
      },
      "tags": [
        "Automation",
        "YouTube",
        "Android",
        "Content"
      ]
    },
    {
      "slug": "syncral-engine-2",
      "title": "SYNCRAL — Engine 2",
      "categories": [
        "ai",
        "software"
      ],
      "status": "In progress",
      "year": "2024–",
      "featured": false,
      "summary": "Second-generation production engine for Syncral: a more capable automated video pipeline with voiceover and synchronized audio.",
      "problem": "The first pipeline needed stronger editing, narration, and audio/text synchronization to produce publishable clips without constant manual fixes.",
      "vision": "A composable engine that drives browsers for capture, generates voiceovers with open-source TTS, layers sound effects, and composes video with tight audio/text sync on render workers.",
      "architecture": "Playwright-driven capture/automation, open-source Piper voiceover, sound-effect integration, video composition, audio/text synchronization, and render-worker deployment.",
      "stack": [
        "Playwright",
        "Piper TTS (open-source)",
        "Render workers",
        "Video composition",
        "Audio/text sync"
      ],
      "features": [
        "Playwright-based automation",
        "Open-source Piper voiceover generation",
        "Sound-effect integration",
        "Video composition pipeline",
        "Audio and text synchronization",
        "Render-worker deployment"
      ],
      "challenges": "Dependency troubleshooting across the stack, build and regression testing, keeping voiceover quality acceptable, and synchronizing generated audio with on-screen text.",
      "results": [
        "Engine 2 development advancing the Syncral pipeline",
        "Build and regression testing established"
      ],
      "statusNote": "In progress. Core pipeline components are being integrated; full production reliability is not yet claimed.",
      "roadmap": [
        "Finalize render-worker topology",
        "Tune voiceover and SFX mixing",
        "End-to-end regression suite",
        "Fold into Syncral main app"
      ],
      "links": {
        "repo": "https://github.com/capredbeard08/YAPSPAWN",
        "live": ""
      },
      "tags": [
        "Automation",
        "TTS",
        "Video",
        "Pipeline"
      ]
    },
    {
      "slug": "scholarship-tracker",
      "title": "International Scholarship Tracker",
      "categories": [
        "edtech"
      ],
      "status": "Planned",
      "year": "2025–",
      "featured": false,
      "summary": "A dedicated scholarship intelligence and tracking platform that consolidates scattered international opportunities into one organized environment.",
      "problem": "International scholarship opportunities are fragmented across university sites, government portals, embassies, research institutions, foundations, and individual programme pages. Applicants struggle to verify legitimacy, compare eligibility, understand funding, and track deadlines.",
      "vision": "One organized environment to discover, filter, save, compare, and track scholarship opportunities — with official sources as the priority and clear status labelling.",
      "architecture": "A structured listing schema (18 fields per opportunity), search and multi-facet filtering, a personal save/track workspace, and (proposed) reminders, matching, and verification tooling.",
      "stack": [
        "Web application",
        "Structured data schema",
        "Search & filtering",
        "User workspace (proposed)"
      ],
      "features": [
        "Search and filter by country, level, discipline, funding type",
        "Discover fully funded opportunities",
        "Save and track application deadlines",
        "Organize application progress",
        "Compare eligibility requirements",
        "Access official application sources"
      ],
      "challenges": "Source verification and avoiding invented opportunities; keeping data current; clear labelling of open/upcoming/closed/unverified/archived statuses.",
      "results": [
        "Product concept and information architecture defined",
        "18-field listing schema specified"
      ],
      "statusNote": "Dedicated product concept and development initiative. Treat as Planned until an actual implementation with verified data exists. No opportunities are invented here.",
      "roadmap": [
        "Build listing schema and ingestion",
        "Implement search and filters",
        "Add personal tracking workspace",
        "Propose reminders and matching (verify before build)"
      ],
      "links": {
        "repo": "",
        "live": ""
      },
      "tags": [
        "Education",
        "Tracking",
        "Search"
      ]
    },
    {
      "slug": "medical-atlas",
      "title": "MEDICAL ATLAS",
      "categories": [
        "healthcare",
        "research"
      ],
      "status": "In progress",
      "year": "2024–",
      "featured": false,
      "summary": "A multidisciplinary medical research and knowledge-infrastructure initiative mapping specialties, diagnostics, research resources, and open-source medical technologies.",
      "problem": "Medical knowledge is vast and siloed. Researchers and builders need a structured map of specialties, diagnostic capabilities, and open tooling to find gaps and reuse existing work.",
      "vision": "A living map of medical domains with diagnostic technology catalogues, clinical research resources, and open-source software discovery — built as research infrastructure, not clinical guidance.",
      "architecture": "Specialty and subspecialty maps, diagnostic-technology classifications, research-resource catalogues, and an open-source-software index, with explicit gap identification.",
      "stack": [
        "Knowledge mapping",
        "Structured catalogues",
        "Open-source index",
        "Research reviews"
      ],
      "features": [
        "Comprehensive specialty mapping",
        "Subspecialty identification",
        "Diagnostic technology cataloguing",
        "Clinical research resource identification",
        "Open-source medical software discovery",
        "Research completeness reviews and gap analysis"
      ],
      "challenges": "Breadth of medicine; avoiding clinical-validation claims; keeping catalogues accurate; distinguishing research from certified guidance.",
      "results": [
        "Coverage begun across dermatology, ENT/audiology, dentistry/oral surgery, orthopaedics/sports medicine, nephrology/dialysis, gastroenterology/hepatology, pulmonology, and supporting disciplines",
        "Open-source examples catalogued: OpenEMR, OHDSI Atlas, MONAI, 3D Slicer, Biopython"
      ],
      "statusNote": "Extensive research and resource cataloguing, with continued expansion and verification. Research only — not clinical validation or medical certification.",
      "roadmap": [
        "Expand specialty coverage",
        "Deepen diagnostic-technology catalogue",
        "Add verification and dating to entries",
        "Prototype a queryable interface"
      ],
      "links": {
        "repo": "",
        "live": ""
      },
      "tags": [
        "Healthcare",
        "Research",
        "Open source"
      ]
    },
    {
      "slug": "atlas",
      "title": "ATLAS — Open-Source Technology Intelligence",
      "categories": [
        "research"
      ],
      "status": "In progress",
      "year": "2022–",
      "featured": false,
      "summary": "An open-source technology research and knowledge-mapping initiative: discover, verify, evaluate, combine, and prototype useful technologies.",
      "problem": "Useful open-source technologies are easy to lose in the noise. Without a method, promising tools are rediscovered repeatedly and good combinations are missed.",
      "vision": "A disciplined research pipeline that turns scattered open-source discovery into a reusable map of technologies, their strengths, gaps, and practical combinations.",
      "architecture": "A six-step methodology (Discover, Verify, Evaluate, Combine, Prototype, Adopt/Reject) across technology domains, with proposed combinations tracked separately from prototypes and completed implementations.",
      "stack": [
        "Research methodology",
        "Technology catalogue",
        "Combination proposals",
        "Prototypes"
      ],
      "features": [
        "Discovery and verification of open-source technologies",
        "Comparative evaluation",
        "Proposed technology combinations",
        "Prototypes and adoption decisions",
        "Coverage across healthcare, dev tools, AI infra, automation, business systems, data, and platforms"
      ],
      "challenges": "Sustaining catalogue accuracy at scale; separating research from implemented work; verifying historical counts before repeating them.",
      "results": [
        "Previously documented research including broad catalogue coverage across 29 technology domains and many subject areas",
        "Disciplined methodology applied across multiple domains"
      ],
      "statusNote": "In progress. Historical figures (e.g. 643 catalogue entries, 29 domains, 52+ subject areas, 30 combinations) should be re-checked against the underlying catalogue before reuse.",
      "roadmap": [
        "Re-verify catalogue counts",
        "Convert top combinations into prototypes",
        "Publish a queryable index",
        "Adopt or reject pending items"
      ],
      "links": {
        "repo": "",
        "live": ""
      },
      "tags": [
        "Open source",
        "Research",
        "Intelligence"
      ]
    },
    {
      "slug": "draught",
      "title": "DRAUGHT",
      "categories": [
        "gaming"
      ],
      "status": "Planned",
      "year": "2025–",
      "featured": false,
      "summary": "An original PC-first, open-world, single-player atmospheric horror game with environmental storytelling.",
      "problem": "Many horror titles lean on monetization mechanics or fragment the story. DRAUGHT aims for a complete, respectful single-player experience.",
      "vision": "A coherent open-world horror experience: atmospheric exploration, environmental storytelling, no pay-to-win, no unnecessary currency, no artificial fragmentation of the main story.",
      "architecture": "Built in Godot with the Jolt physics engine, developed in an OpenCode environment on an Android 12 / Samsung S10+ device (Configuration 4.7 Mobile) for early iteration.",
      "stack": [
        "Godot",
        "Jolt",
        "OpenCode",
        "GDScript/C#",
        "Sprint-based development"
      ],
      "features": [
        "Atmospheric open-world exploration",
        "Environmental storytelling",
        "Complete single-player campaign",
        "No pay-to-win or artificial currency",
        "Unfragmented main narrative"
      ],
      "narrative": [
        "5 PM ferry duty",
        "River Faust",
        "Fern County",
        "Institution seal",
        "Far Landing"
      ],
      "challenges": "Worldbuilding density, performance on a mobile dev environment, horror pacing, and scope management for a single developer.",
      "results": [
        "Concept, worldbuilding, and technical direction established",
        "Sprint 01: Bellwether greybox"
      ],
      "statusNote": "Concept, worldbuilding, technical direction, and initial roadmap only. Not a completed game — do not describe as released.",
      "roadmap": [
        "Expand greybox (Sprint 02+)",
        "Core interaction and horror systems",
        "Narrative scripting",
        "Target launch $19.99 (possible $16.99 intro / $24.99 later)"
      ],
      "links": {
        "repo": "",
        "live": ""
      },
      "tags": [
        "Game",
        "Horror",
        "Godot",
        "Open world"
      ]
    }
  ],
  "medicalAtlas": {
    "intro": "A multidisciplinary medical research and knowledge-infrastructure initiative mapping specialties, diagnostic capabilities, research resources, and open-source medical technologies. Research only — not clinical guidance.",
    "specialties": [
      {
        "name": "Dermatology & Dermatopathology",
        "detail": "Skin disease mapping, imaging, and pathology resources."
      },
      {
        "name": "ENT & Audiology",
        "detail": "Ear, nose, throat, and hearing diagnostics."
      },
      {
        "name": "Dentistry & Oral Surgery",
        "detail": "Oral health, surgery, and prosthodontics resources."
      },
      {
        "name": "Orthopaedics & Sports Medicine",
        "detail": "Musculoskeletal, injury, and rehabilitation."
      },
      {
        "name": "Nephrology & Dialysis",
        "detail": "Kidney function, renal replacement, dialysis."
      },
      {
        "name": "Gastroenterology & Hepatology",
        "detail": "Digestive and liver systems."
      },
      {
        "name": "Pulmonology",
        "detail": "Respiratory diagnostics and care."
      },
      {
        "name": "Supporting disciplines",
        "detail": "Identified during ongoing research."
      }
    ],
    "openSource": [
      {
        "name": "OpenEMR",
        "note": "Electronic health records and medical practice management."
      },
      {
        "name": "OHDSI Atlas",
        "note": "Observational health-data analytics and characterization."
      },
      {
        "name": "MONAI",
        "note": "Medical open network for AI imaging."
      },
      {
        "name": "3D Slicer",
        "note": "Image computing and visualization platform."
      },
      {
        "name": "Biopython",
        "note": "Computational biology and bioinformatics tooling."
      }
    ],
    "objectives": [
      "Comprehensive specialty mapping",
      "Subspecialty identification",
      "Diagnostic technology cataloguing",
      "Clinical research resource identification",
      "Open-source medical software discovery",
      "Medical data infrastructure research",
      "Identification of knowledge gaps",
      "Research completeness reviews"
    ]
  },
  "atlasResearch": {
    "intro": "Open-source technology research and knowledge mapping: discover, verify, evaluate, combine, and prototype useful technologies.",
    "methodology": [
      {
        "step": "Discover",
        "detail": "Find relevant open-source technologies."
      },
      {
        "step": "Verify",
        "detail": "Confirm maintenance, licensing, and fitness."
      },
      {
        "step": "Evaluate",
        "detail": "Compare strengths, weaknesses, and trade-offs."
      },
      {
        "step": "Combine",
        "detail": "Propose how useful technologies fit together."
      },
      {
        "step": "Prototype",
        "detail": "Build small proofs of the combinations."
      },
      {
        "step": "Adopt or Reject",
        "detail": "Decide and record the outcome."
      }
    ],
    "domains": [
      "Healthcare technology",
      "Developer tools",
      "AI infrastructure",
      "Automation",
      "Business systems",
      "Data infrastructure",
      "Software development",
      "Digital platforms"
    ],
    "note": "Historical catalogue figures (e.g. 643 entries, 29 domains, 52+ subject areas, 30 combinations) are retained provisionally and should be re-checked against the underlying catalogue before reuse."
  },
  "skills": [
    {
      "group": "Website & Full-Stack Development",
      "items": [
        {
          "name": "Responsive website development",
          "level": 90
        },
        {
          "name": "Frontend architecture",
          "level": 85
        },
        {
          "name": "Backend development",
          "level": 82
        },
        {
          "name": "Database architecture",
          "level": 80
        },
        {
          "name": "Authentication & authorization",
          "level": 80
        },
        {
          "name": "API integration",
          "level": 85
        },
        {
          "name": "E-commerce & payments",
          "level": 78
        },
        {
          "name": "SaaS platforms",
          "level": 80
        },
        {
          "name": "Cloud, deployment & hosting",
          "level": 78
        },
        {
          "name": "Security & session management",
          "level": 75
        },
        {
          "name": "Testing, debugging & performance",
          "level": 80
        }
      ]
    },
    {
      "group": "Software, AI & Automation",
      "items": [
        {
          "name": "Application development (web & Android)",
          "level": 82
        },
        {
          "name": "AI-assisted automation",
          "level": 80
        },
        {
          "name": "Workflow & publishing automation",
          "level": 83
        },
        {
          "name": "OAuth & platform APIs (e.g. YouTube)",
          "level": 78
        },
        {
          "name": "Video processing pipelines",
          "level": 72
        },
        {
          "name": "Text-to-speech / voiceover integration",
          "level": 70
        }
      ]
    },
    {
      "group": "SaaS & Digital Products",
      "items": [
        {
          "name": "Product architecture",
          "level": 82
        },
        {
          "name": "Privacy-conscious design",
          "level": 78
        },
        {
          "name": "Authentication systems (e.g. Better Auth)",
          "level": 76
        },
        {
          "name": "AI feature research (e.g. Groq)",
          "level": 74
        }
      ]
    },
    {
      "group": "Research & Intelligence",
      "items": [
        {
          "name": "Open-source technology research",
          "level": 85
        },
        {
          "name": "Comparative evaluation",
          "level": 84
        },
        {
          "name": "Knowledge mapping",
          "level": 82
        },
        {
          "name": "Healthcare knowledge infrastructure",
          "level": 76
        },
        {
          "name": "Academic & business research",
          "level": 80
        }
      ]
    },
    {
      "group": "Entrepreneurship & Commerce",
      "items": [
        {
          "name": "Brand & product development",
          "level": 80
        },
        {
          "name": "Digital commerce infrastructure",
          "level": 80
        },
        {
          "name": "Regulatory & manufacturing research",
          "level": 70
        },
        {
          "name": "Business development",
          "level": 78
        }
      ]
    },
    {
      "group": "Game Development",
      "items": [
        {
          "name": "Game engines (Godot)",
          "level": 68
        },
        {
          "name": "Worldbuilding & narrative",
          "level": 75
        },
        {
          "name": "Physics & interaction systems (Jolt)",
          "level": 64
        },
        {
          "name": "Sprint-based production",
          "level": 70
        }
      ]
    },
    {
      "group": "Professional & Supporting",
      "items": [
        {
          "name": "HR management & recruitment",
          "level": 72
        },
        {
          "name": "Organizational behaviour & admin systems",
          "level": 74
        },
        {
          "name": "Business & technical writing",
          "level": 85
        },
        {
          "name": "Independent research & strategy",
          "level": 84
        }
      ]
    }
  ],
  "scholarships": [
    {
      "demo": true,
      "name": "EXAMPLE OPPORTUNITY (illustrative — not a real scholarship)",
      "funder": "—",
      "country": "—",
      "host": "—",
      "nationality": "—",
      "level": "—",
      "discipline": "—",
      "coverage": "—",
      "tuition": "—",
      "allowance": "—",
      "accommodation": "—",
      "travel": "—",
      "requirements": "—",
      "opens": "—",
      "closes": "—",
      "link": "",
      "source": "Example only",
      "status": "Unverified"
    }
  ],
  "scholarshipFilters": [
    "Country",
    "Academic level",
    "Discipline",
    "Funding type",
    "Fully funded"
  ],
  "scholarshipSchema": [
    {
      "key": "name",
      "label": "Scholarship"
    },
    {
      "key": "funder",
      "label": "Funding Org"
    },
    {
      "key": "country",
      "label": "Country"
    },
    {
      "key": "host",
      "label": "Host Institution"
    },
    {
      "key": "nationality",
      "label": "Eligible Nationalities"
    },
    {
      "key": "level",
      "label": "Academic Level"
    },
    {
      "key": "discipline",
      "label": "Discipline"
    },
    {
      "key": "coverage",
      "label": "Funding Coverage"
    },
    {
      "key": "tuition",
      "label": "Tuition"
    },
    {
      "key": "allowance",
      "label": "Living Allowance"
    },
    {
      "key": "accommodation",
      "label": "Accommodation"
    },
    {
      "key": "travel",
      "label": "Travel"
    },
    {
      "key": "requirements",
      "label": "Requirements"
    },
    {
      "key": "opens",
      "label": "Opens"
    },
    {
      "key": "closes",
      "label": "Closes"
    },
    {
      "key": "link",
      "label": "Official Link"
    },
    {
      "key": "source",
      "label": "Source / Verified"
    },
    {
      "key": "status",
      "label": "Status"
    }
  ],
  "scholarshipStatuses": [
    "Open",
    "Upcoming",
    "Closed",
    "Unverified",
    "Archived"
  ]
};
