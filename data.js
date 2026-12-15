/* FORGE AI — data layer
   Add a tool by appending one object to TOOLS. Categories are referenced by id.
   Pricing labels: Free | Freemium | Paid | Unknown. Keep details factual. */

const CATEGORIES = [
  {
    id: "coding",
    name: "AI Coding & Programming",
    short: "Coding",
    icon: "code",
    description: "Copilots, editors and agents that write, refactor and ship code."
  },
  {
    id: "image",
    name: "AI Image Generation",
    short: "Image",
    icon: "image",
    description: "From prompt to picture — generation, editing and visual style."
  },
  {
    id: "video",
    name: "AI Video Generation",
    short: "Video",
    icon: "video",
    description: "Text-to-video, avatars and AI-assisted post-production."
  },
  {
    id: "motion",
    name: "AI Motion Graphics",
    short: "Motion",
    icon: "motion",
    description: "Animate interfaces, characters and brand systems in motion."
  },
  {
    id: "uiux",
    name: "AI UI/UX Design",
    short: "UI / UX",
    icon: "ui",
    description: "Design, prototype and hand off digital products faster."
  },
  {
    id: "research",
    name: "AI Research",
    short: "Research",
    icon: "research",
    description: "Search, read and synthesize knowledge with sources."
  },
  {
    id: "writing",
    name: "AI Writing",
    short: "Writing",
    icon: "writing",
    description: "Draft, edit and refine copy that sounds like you."
  },
  {
    id: "audio",
    name: "AI Audio & Music",
    short: "Audio",
    icon: "audio",
    description: "Voices, music and audio cleanup powered by AI."
  },
  {
    id: "productivity",
    name: "AI Productivity",
    short: "Productivity",
    icon: "productivity",
    description: "Automate busywork, meetings and everyday workflows."
  },
  {
    id: "threed",
    name: "AI 3D Modeling",
    short: "3D",
    icon: "threed",
    description: "Turn ideas into models, scenes and interactive 3D."
  }
];

const TOOLS = [
  {
    id: "cursor",
    name: "Cursor",
    logo: "Cu",
    category: "coding",
    pricing: "Freemium",
    pricingNote: "Free tier with paid plans. Check Cursor for current limits.",
    description: "An AI-powered code editor built around an assistant that can chat with your codebase, suggest edits and work through multi-step changes.",
    tagline: "The editor that thinks with you.",
    bestFor: "AI-assisted coding inside a familiar editor",
    capabilities: [
      "Codebase-aware chat",
      "Inline code completion",
      "Multi-file editing",
      "Agent-style task execution"
    ],
    useCases: [
      "Building and refactoring projects",
      "Exploring unfamiliar code",
      "Speeding up repetitive edits"
    ],
    pros: [
      "Familiar editor experience",
      "Strong codebase context",
      "Fast iteration loop"
    ],
    cons: [
      "AI output still needs review",
      "Best experience may need a paid plan"
    ],
    tags: ["Code editor", "Agent", "Refactor", "IDE"],
    url: "https://cursor.com",
    featured: true,
    trending: 3
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    logo: "GH",
    category: "coding",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Verify current availability for your account.",
    description: "An AI pair programmer integrated into popular editors and GitHub, offering inline suggestions, chat and coding assistance.",
    bestFor: "Day-to-day coding assistance across editors",
    capabilities: [
      "Inline code suggestions",
      "Chat in the editor",
      "Code explanations",
      "GitHub workflow support"
    ],
    useCases: [
      "Everyday coding",
      "Learning unfamiliar APIs",
      "Drafting tests and boilerplate"
    ],
    pros: [
      "Broad editor support",
      "Integrates with GitHub",
      "Helpful for routine code"
    ],
    cons: [
      "Suggestions can be generic",
      "Generated code requires review"
    ],
    tags: ["Autocomplete", "Pair programming", "IDE", "GitHub"],
    url: "https://github.com/features/copilot",
    featured: false
  },
  {
    id: "claude-code",
    name: "Claude Code",
    logo: "CC",
    category: "coding",
    pricing: "Paid",
    pricingNote: "Requires a Claude subscription or API access. Confirm current plans with Anthropic.",
    description: "An agentic coding tool from Anthropic that works in the terminal and can read, edit and run code across a project.",
    bestFor: "Multi-step development tasks in the terminal",
    capabilities: [
      "Terminal-based coding agent",
      "Project-wide edits",
      "Command execution",
      "Git-aware workflows"
    ],
    useCases: [
      "Large refactors",
      "Automating development tasks",
      "Working across multiple files"
    ],
    pros: [
      "Strong reasoning on complex tasks",
      "Works directly in your environment",
      "Handles multi-step work"
    ],
    cons: [
      "Requires a paid Claude plan or API",
      "Terminal-first workflow"
    ],
    tags: ["Agent", "Terminal", "Refactor", "Anthropic"],
    url: "https://www.anthropic.com/claude-code",
    featured: false,
    trending: 1
  },
  {
    id: "v0",
    name: "v0",
    logo: "v0",
    category: "coding",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Check Vercel for current usage limits.",
    description: "Vercel's generative UI tool for turning prompts into interface prototypes and frontend code.",
    bestFor: "Rapid UI prototypes and frontend drafts",
    capabilities: [
      "Prompt-to-UI generation",
      "React and Next.js-oriented output",
      "Iterative design chat",
      "Code export"
    ],
    useCases: [
      "Rapid prototypes",
      "Landing page drafts",
      "UI exploration"
    ],
    pros: [
      "Fast concept-to-code loop",
      "Modern frontend focus",
      "Easy iteration"
    ],
    cons: [
      "Output may need cleanup",
      "Best for web UI rather than general code"
    ],
    tags: ["UI generation", "React", "Prototyping", "Vercel"],
    url: "https://v0.app",
    featured: false
  },
  {
    id: "midjourney",
    name: "Midjourney",
    logo: "Mj",
    category: "image",
    pricing: "Paid",
    pricingNote: "Requires a paid plan. Check Midjourney for current tiers and usage rules.",
    description: "A generative image platform known for distinctive, highly stylized visuals created from text prompts.",
    tagline: "Where prompts become worlds.",
    bestFor: "Stylized image generation and visual exploration",
    capabilities: [
      "Text-to-image generation",
      "Style and reference controls",
      "Image variations and upscaling",
      "Web-based creation"
    ],
    useCases: [
      "Concept art",
      "Editorial visuals",
      "Moodboards and style exploration"
    ],
    pros: [
      "Strong visual style",
      "Active creative community",
      "Rich style controls"
    ],
    cons: [
      "Requires a paid plan",
      "Prompt control has a learning curve"
    ],
    tags: ["Image generation", "Art", "Concept", "Style"],
    url: "https://www.midjourney.com",
    featured: true
  },
  {
    id: "adobe-firefly",
    name: "Adobe Firefly",
    logo: "Ff",
    category: "image",
    pricing: "Freemium",
    pricingNote: "Generative credits and plan availability vary. Check Adobe for current details.",
    description: "Adobe's generative AI family for creating and editing images, with features integrated across Creative Cloud apps.",
    bestFor: "Generative image editing inside Adobe workflows",
    capabilities: [
      "Text-to-image generation",
      "Generative fill and expand",
      "Style reference",
      "Creative Cloud integration"
    ],
    useCases: [
      "Marketing visuals",
      "Photo edits",
      "Design assets"
    ],
    pros: [
      "Integrated with Adobe tools",
      "Designed for creative workflows",
      "Familiar interface for creatives"
    ],
    cons: [
      "Plan limits and credits vary",
      "Some features require an Adobe subscription"
    ],
    tags: ["Adobe", "Generative fill", "Design", "Editing"],
    url: "https://firefly.adobe.com",
    featured: false
  },
  {
    id: "ideogram",
    name: "Ideogram",
    logo: "Id",
    category: "image",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Confirm current limits with Ideogram.",
    description: "An image generator with a focus on rendering readable text and typography inside generated visuals.",
    bestFor: "Typography-led images and posters",
    capabilities: [
      "Text-to-image generation",
      "Text rendering in images",
      "Style presets",
      "Remix and edit tools"
    ],
    useCases: [
      "Posters and social graphics",
      "Logo concepts",
      "Typography-led visuals"
    ],
    pros: [
      "Strong text rendering",
      "Simple prompt workflow",
      "Useful for design mockups"
    ],
    cons: [
      "Not a replacement for production design tools",
      "Plan limits apply"
    ],
    tags: ["Typography", "Poster", "Image generation", "Design"],
    url: "https://ideogram.ai",
    featured: false
  },
  {
    id: "stable-diffusion",
    name: "Stable Diffusion",
    logo: "SD",
    category: "image",
    pricing: "Free",
    pricingNote: "Open model family. Costs depend on your hardware or any hosted service you choose.",
    description: "An open image-generation model family that can be run locally or through many third-party interfaces and services.",
    bestFor: "Custom and self-hosted image pipelines",
    capabilities: [
      "Open model weights",
      "Local or self-hosted generation",
      "Community extensions",
      "Broad tooling ecosystem"
    ],
    useCases: [
      "Custom image pipelines",
      "Private experimentation",
      "Research and learning"
    ],
    pros: [
      "Open and customizable",
      "Can run locally",
      "Large ecosystem"
    ],
    cons: [
      "Requires technical setup",
      "Quality depends on model and tooling",
      "Hardware demands vary"
    ],
    tags: ["Open source", "Local", "Diffusion", "Custom"],
    url: "https://stability.ai",
    featured: false
  },
  {
    id: "flux",
    name: "FLUX",
    logo: "Fx",
    category: "image",
    pricing: "Unknown",
    pricingNote: "Models are available openly and through hosted providers. Hosted pricing varies by provider.",
    description: "An image generation model family from Black Forest Labs, available through hosted APIs and community tools.",
    bestFor: "High-fidelity generation with flexible hosting",
    capabilities: [
      "Text-to-image generation",
      "Open model options",
      "Hosted API access",
      "Community tooling"
    ],
    useCases: [
      "Custom generation stacks",
      "Design exploration",
      "Developer integrations"
    ],
    pros: [
      "Flexible deployment options",
      "Strong image quality",
      "Active developer ecosystem"
    ],
    cons: [
      "Hosted pricing varies",
      "Setup and tuning depend on the provider"
    ],
    tags: ["Open model", "API", "Image generation", "Developer"],
    url: "https://blackforestlabs.ai",
    featured: false
  },
  {
    id: "runway",
    name: "Runway",
    logo: "Rw",
    category: "video",
    pricing: "Freemium",
    pricingNote: "Free and paid plans with credit limits. Check Runway for current details.",
    description: "A creative AI platform for generating and editing video, with a suite of models and post-production tools.",
    tagline: "A film studio in a browser.",
    bestFor: "AI-assisted video creation and editing",
    capabilities: [
      "Text and image-to-video",
      "Video editing tools",
      "Motion and visual effects",
      "Generative workflows"
    ],
    useCases: [
      "Short films",
      "Music videos",
      "Social video"
    ],
    pros: [
      "Broad creative toolkit",
      "Fast iteration",
      "Strong visual results"
    ],
    cons: [
      "Credits and plan limits",
      "Output consistency varies"
    ],
    tags: ["Video", "Motion", "Editing", "Generation"],
    url: "https://runwayml.com",
    featured: true,
    trending: 5
  },
  {
    id: "pika",
    name: "Pika",
    logo: "Pk",
    category: "video",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Verify current credits with Pika.",
    description: "An AI video tool for creating short clips from text or images, with playful effects and editing features.",
    bestFor: "Short-form social video and creative effects",
    capabilities: [
      "Text and image-to-video",
      "Video effects",
      "Clip extension",
      "Flexible aspect ratios"
    ],
    useCases: [
      "Social clips",
      "Creative experiments",
      "Quick visual ideas"
    ],
    pros: [
      "Approachable interface",
      "Fun effect-driven output",
      "Fast generation"
    ],
    cons: [
      "Short-form focus",
      "Limited control for complex edits"
    ],
    tags: ["Video", "Social", "Effects", "Short-form"],
    url: "https://pika.art",
    featured: false
  },
  {
    id: "luma-dream-machine",
    name: "Luma Dream Machine",
    logo: "Ld",
    category: "video",
    pricing: "Freemium",
    pricingNote: "Free credits and paid plans vary. Check Luma for current access.",
    description: "Luma's generative video tool for turning text and images into short cinematic shots.",
    bestFor: "Cinematic concept shots from prompts",
    capabilities: [
      "Text-to-video",
      "Image-to-video",
      "Camera motion prompts",
      "Keyframes"
    ],
    useCases: [
      "Concept shots",
      "Storyboards",
      "Visual experiments"
    ],
    pros: [
      "Cinematic motion quality",
      "Simple prompt workflow",
      "Image-driven control"
    ],
    cons: [
      "Clip length limits",
      "Credits vary by plan"
    ],
    tags: ["Video", "Cinematic", "Storyboard", "Keyframes"],
    url: "https://lumalabs.ai/dream-machine",
    featured: false
  },
  {
    id: "sora",
    name: "Sora",
    logo: "So",
    category: "video",
    pricing: "Paid",
    pricingNote: "Availability and plan requirements vary by region. Check OpenAI for current access.",
    description: "OpenAI's text-to-video generation system for creating short video scenes from prompts.",
    bestFor: "Prompt-driven cinematic video scenes",
    capabilities: [
      "Text-to-video",
      "Image-to-video",
      "Scene remixing",
      "Storyboard tools"
    ],
    useCases: [
      "Creative shorts",
      "Previsualization",
      "Visual storytelling"
    ],
    pros: [
      "Strong scene coherence",
      "Natural-language control",
      "Integrated with the OpenAI ecosystem"
    ],
    cons: [
      "Access tied to OpenAI plans and availability",
      "Limited duration per clip"
    ],
    tags: ["Video", "Cinematic", "OpenAI", "Storyboard"],
    url: "https://sora.com",
    featured: false
  },
  {
    id: "jitter",
    name: "Jitter",
    logo: "Ji",
    category: "motion",
    pricing: "Freemium",
    pricingNote: "Free tier with paid plans. Check Jitter for export and team limits.",
    description: "A motion design tool for creating animated interfaces, social graphics and brand assets from a simple timeline.",
    bestFor: "Fast UI and social motion design",
    capabilities: [
      "Timeline animation",
      "UI motion presets",
      "Video, GIF and Lottie export",
      "Figma import"
    ],
    useCases: [
      "Product motion",
      "Social animation",
      "Brand visuals"
    ],
    pros: [
      "Focused, fast workflow",
      "Clean templates",
      "Easy exports"
    ],
    cons: [
      "Less deep than full motion suites",
      "Plan limits on exports"
    ],
    tags: ["Motion design", "UI animation", "Lottie", "Social"],
    url: "https://jitter.video",
    featured: false
  },
  {
    id: "rive",
    name: "Rive",
    logo: "Rv",
    category: "motion",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Verify current editor and runtime limits.",
    description: "A platform for building interactive motion graphics and animations that run in real time across apps and websites.",
    bestFor: "Interactive product animation",
    capabilities: [
      "Interactive state machines",
      "Real-time animation",
      "Web and app runtime",
      "Collaborative editor"
    ],
    useCases: [
      "Product interactions",
      "Game UI",
      "Web animations"
    ],
    pros: [
      "Interactive by design",
      "Lightweight runtime",
      "Strong for product teams"
    ],
    cons: [
      "Learning curve for state machines",
      "Best value for interactive use cases"
    ],
    tags: ["Interactive", "Motion", "Runtime", "Product"],
    url: "https://rive.app",
    featured: false
  },
  {
    id: "lottiefiles",
    name: "LottieFiles",
    logo: "Lf",
    category: "motion",
    pricing: "Freemium",
    pricingNote: "Free and paid plans exist. Check LottieFiles for asset and team limits.",
    description: "A platform for creating, editing and shipping Lottie animations for web and mobile products.",
    bestFor: "Lottie animation libraries and handoff",
    capabilities: [
      "Lottie editor",
      "Animation library",
      "Developer handoff",
      "Team libraries"
    ],
    useCases: [
      "Micro-interactions",
      "Loading states",
      "Product illustrations"
    ],
    pros: [
      "Large animation library",
      "Easy developer integration",
      "Cross-platform support"
    ],
    cons: [
      "Advanced edits may need another tool",
      "Some assets require paid plans"
    ],
    tags: ["Lottie", "Micro-interactions", "Library", "Handoff"],
    url: "https://lottiefiles.com",
    featured: false
  },
  {
    id: "wonder-studio",
    name: "Wonder Studio",
    logo: "Ws",
    category: "motion",
    pricing: "Paid",
    pricingNote: "Paid access. Confirm current plans and platform availability with Wonder Dynamics.",
    description: "An AI tool from Wonder Dynamics that animates CGI characters in live-action footage with automatic tracking and compositing.",
    bestFor: "CGI character animation in live footage",
    capabilities: [
      "Character replacement",
      "Automatic animation",
      "Lighting and compositing",
      "Scene tracking"
    ],
    useCases: [
      "VFX previsualization",
      "Indie filmmaking",
      "Character-driven shorts"
    ],
    pros: [
      "Automates complex VFX steps",
      "Accessible to smaller teams",
      "Works with 3D characters"
    ],
    cons: [
      "Paid access",
      "Best results need clean footage"
    ],
    tags: ["VFX", "CGI", "Compositing", "Filmmaking"],
    url: "https://wonderdynamics.com",
    featured: false
  },
  {
    id: "figma",
    name: "Figma",
    logo: "Fg",
    category: "uiux",
    pricing: "Freemium",
    pricingNote: "Free and paid plans. AI features and limits vary by plan and product area.",
    description: "A collaborative interface design platform with AI features across design, prototyping and developer handoff.",
    tagline: "Design at the speed of thought.",
    bestFor: "Collaborative product design and prototyping",
    capabilities: [
      "Collaborative design",
      "Interactive prototyping",
      "Design systems",
      "AI-assisted design features"
    ],
    useCases: [
      "Product design",
      "Design systems",
      "Developer handoff"
    ],
    pros: [
      "Industry-standard collaboration",
      "Rich plugin ecosystem",
      "Strong prototyping"
    ],
    cons: [
      "AI features vary by plan",
      "Can feel heavy for simple tasks"
    ],
    tags: ["UI / UX", "Prototyping", "Design system", "Collaboration"],
    url: "https://www.figma.com",
    featured: true
  },
  {
    id: "framer",
    name: "Framer",
    logo: "Fr",
    category: "uiux",
    pricing: "Freemium",
    pricingNote: "Free and paid site plans. Check Framer for domain and CMS limits.",
    description: "A website builder for designers that combines canvas design with responsive publishing and AI-assisted tools.",
    bestFor: "Design-to-publish marketing sites",
    capabilities: [
      "Visual site design",
      "Responsive layouts",
      "CMS and publishing",
      "AI page generation"
    ],
    useCases: [
      "Marketing sites",
      "Portfolios",
      "Startup landing pages"
    ],
    pros: [
      "Design-to-live-site workflow",
      "Fast publishing",
      "Strong motion support"
    ],
    cons: [
      "Less flexible for custom app logic",
      "Paid plans for custom domains"
    ],
    tags: ["Web design", "Publishing", "CMS", "Landing pages"],
    url: "https://www.framer.com",
    featured: false
  },
  {
    id: "uizard",
    name: "Uizard",
    logo: "Uz",
    category: "uiux",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Confirm current project limits with Uizard.",
    description: "An AI-assisted UI design tool for turning text prompts, sketches or screenshots into editable wireframes and prototypes.",
    bestFor: "Fast wireframe and prototype drafts",
    capabilities: [
      "Text-to-UI",
      "Sketch and screenshot import",
      "Wireframes",
      "Prototyping"
    ],
    useCases: [
      "Early concepting",
      "Rapid wireframes",
      "Non-designer workflows"
    ],
    pros: [
      "Very fast first drafts",
      "Low learning curve",
      "Helpful for ideation"
    ],
    cons: [
      "Output needs design refinement",
      "Limited for complex design systems"
    ],
    tags: ["Wireframes", "Text-to-UI", "Prototyping", "Concept"],
    url: "https://uizard.io",
    featured: false
  },
  {
    id: "visily",
    name: "Visily",
    logo: "Vi",
    category: "uiux",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Check Visily for current limits.",
    description: "A wireframing and UI design tool with AI features for turning text, screenshots and templates into editable designs.",
    bestFor: "Collaborative wireframing for non-designers",
    capabilities: [
      "AI wireframe generation",
      "Screenshot-to-design",
      "Team collaboration",
      "Templates"
    ],
    useCases: [
      "Product wireframes",
      "Client mockups",
      "Team brainstorming"
    ],
    pros: [
      "Approachable for non-designers",
      "Fast iteration",
      "Good template range"
    ],
    cons: [
      "Not a full production design suite",
      "Advanced interactions are limited"
    ],
    tags: ["Wireframes", "Collaboration", "Templates", "UI"],
    url: "https://www.visily.ai",
    featured: false
  },
  {
    id: "perplexity",
    name: "Perplexity",
    logo: "Px",
    category: "research",
    pricing: "Freemium",
    pricingNote: "Free and paid plans. Check Perplexity for current limits and search modes.",
    description: "An answer engine that combines web search with AI-generated summaries and linked sources.",
    bestFor: "Fast, source-cited research",
    capabilities: [
      "Source-cited answers",
      "Follow-up questions",
      "Web and academic search modes",
      "Research threads"
    ],
    useCases: [
      "Quick research",
      "Comparing sources",
      "Learning new topics"
    ],
    pros: [
      "Citations alongside answers",
      "Fast, conversational research",
      "Useful follow-ups"
    ],
    cons: [
      "Summaries can miss nuance",
      "Verify critical claims at the source"
    ],
    tags: ["Search", "Citations", "Research", "Answers"],
    url: "https://www.perplexity.ai",
    featured: false,
    trending: 4
  },
  {
    id: "elicit",
    name: "Elicit",
    logo: "El",
    category: "research",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Confirm current credits with Elicit.",
    description: "A research assistant for finding and analyzing academic papers, supporting literature reviews and evidence extraction.",
    bestFor: "Literature reviews and paper analysis",
    capabilities: [
      "Paper search",
      "Data extraction",
      "Literature review support",
      "Structured summaries"
    ],
    useCases: [
      "Academic research",
      "Evidence reviews",
      "Reading lists"
    ],
    pros: [
      "Built for scholarly workflows",
      "Structured extraction",
      "Saves reading time"
    ],
    cons: [
      "Coverage depends on sources",
      "Requires expert verification"
    ],
    tags: ["Academic", "Literature review", "Papers", "Extraction"],
    url: "https://elicit.com",
    featured: false
  },
  {
    id: "consensus",
    name: "Consensus",
    logo: "Co",
    category: "research",
    pricing: "Freemium",
    pricingNote: "Free and paid plans exist. Check Consensus for current access.",
    description: "A search engine for scientific evidence that summarizes findings across published research.",
    bestFor: "Evidence checks across scientific studies",
    capabilities: [
      "Evidence search",
      "Study summaries",
      "Claim exploration",
      "Citation access"
    ],
    useCases: [
      "Evidence checks",
      "Science research",
      "Literature scanning"
    ],
    pros: [
      "Focused on scientific sources",
      "Clear study summaries",
      "Useful for quick evidence scans"
    ],
    cons: [
      "Not a substitute for full review",
      "Database coverage varies"
    ],
    tags: ["Science", "Evidence", "Studies", "Citations"],
    url: "https://consensus.app",
    featured: false
  },
  {
    id: "scispace",
    name: "SciSpace",
    logo: "Sc",
    category: "research",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Verify current limits with SciSpace.",
    description: "A research workspace for reading papers with AI explanations, chat and literature management tools.",
    bestFor: "Reading and organizing academic papers",
    capabilities: [
      "AI chat with papers",
      "Explanations",
      "Literature management",
      "Citation tools"
    ],
    useCases: [
      "Reading dense papers",
      "Literature organization",
      "Study support"
    ],
    pros: [
      "Helps decode technical text",
      "All-in-one reading workspace",
      "Useful citation support"
    ],
    cons: [
      "AI explanations need checking",
      "Some features are paid"
    ],
    tags: ["Papers", "Reading", "AI chat", "Citations"],
    url: "https://scispace.com",
    featured: false
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    logo: "Nl",
    category: "research",
    pricing: "Free",
    pricingNote: "Free with a Google account. Availability and usage limits can vary.",
    description: "Google's AI notebook that works only from the sources you add, helping summarize and explore your own documents.",
    bestFor: "Source-grounded study and synthesis",
    capabilities: [
      "Source-grounded chat",
      "Summaries",
      "Audio overviews",
      "Citations to sources"
    ],
    useCases: [
      "Studying notes",
      "Research synthesis",
      "Document understanding"
    ],
    pros: [
      "Grounded in your sources",
      "Clear citations",
      "Free to use with a Google account"
    ],
    cons: [
      "Limited to uploaded sources",
      "Availability and limits can vary"
    ],
    tags: ["Notes", "Sources", "Study", "Google"],
    url: "https://notebooklm.google.com",
    featured: false
  },
  {
    id: "jasper",
    name: "Jasper",
    logo: "Ja",
    category: "writing",
    pricing: "Paid",
    pricingNote: "Paid subscription. Check Jasper for current plans and usage terms.",
    description: "An AI marketing platform for creating on-brand copy and content across campaigns and channels.",
    bestFor: "On-brand marketing copy at scale",
    capabilities: [
      "Brand voice controls",
      "Marketing copy",
      "Campaign workflows",
      "Team collaboration"
    ],
    useCases: [
      "Campaign copy",
      "Blog drafts",
      "Brand content"
    ],
    pros: [
      "Strong marketing focus",
      "Brand consistency tools",
      "Team workflows"
    ],
    cons: [
      "Paid subscription",
      "Output needs editing"
    ],
    tags: ["Marketing", "Copywriting", "Brand voice", "Teams"],
    url: "https://www.jasper.ai",
    featured: false
  },
  {
    id: "copy-ai",
    name: "Copy.ai",
    logo: "Ca",
    category: "writing",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Check Copy.ai for current workflow limits.",
    description: "An AI platform for go-to-market teams, with workflows for copy, research and repetitive content tasks.",
    bestFor: "Go-to-market content workflows",
    capabilities: [
      "Copy generation",
      "Workflow automation",
      "Brand voice",
      "Multi-channel content"
    ],
    useCases: [
      "Sales outreach",
      "Content operations",
      "Repetitive copy tasks"
    ],
    pros: [
      "Workflow-oriented",
      "Broad template library",
      "Useful for teams"
    ],
    cons: [
      "Best features require a paid plan",
      "Quality varies by brief"
    ],
    tags: ["Copywriting", "Workflows", "Sales", "Content"],
    url: "https://www.copy.ai",
    featured: false
  },
  {
    id: "grammarly",
    name: "Grammarly",
    logo: "Gr",
    category: "writing",
    pricing: "Freemium",
    pricingNote: "Free and paid plans. Advanced AI features may require a subscription.",
    description: "A writing assistant that checks grammar, clarity and tone across apps and browsers, with generative writing features.",
    bestFor: "Everyday writing and editing",
    capabilities: [
      "Grammar and clarity checks",
      "Tone suggestions",
      "Generative rewriting",
      "Cross-app integration"
    ],
    useCases: [
      "Everyday writing",
      "Professional emails",
      "Editing drafts"
    ],
    pros: [
      "Works across many apps",
      "Reliable core corrections",
      "Easy to adopt"
    ],
    cons: [
      "Advanced AI features need a paid plan",
      "Suggestions can flatten voice"
    ],
    tags: ["Editing", "Grammar", "Tone", "Assistant"],
    url: "https://www.grammarly.com",
    featured: false
  },
  {
    id: "quillbot",
    name: "QuillBot",
    logo: "Qb",
    category: "writing",
    pricing: "Freemium",
    pricingNote: "Free and paid plans. Check QuillBot for current limits.",
    description: "A writing toolkit for paraphrasing, summarizing and checking grammar, useful for editing and study workflows.",
    bestFor: "Paraphrasing and quick editing",
    capabilities: [
      "Paraphrasing",
      "Summarizing",
      "Grammar checking",
      "Citation tools"
    ],
    useCases: [
      "Rewriting drafts",
      "Study notes",
      "Quick edits"
    ],
    pros: [
      "Simple, focused tools",
      "Helpful for students",
      "Free tier available"
    ],
    cons: [
      "Paraphrasing needs review",
      "Advanced modes are paid"
    ],
    tags: ["Paraphrase", "Summarize", "Grammar", "Study"],
    url: "https://quillbot.com",
    featured: false
  },
  {
    id: "writesonic",
    name: "Writesonic",
    logo: "Wo",
    category: "writing",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Verify current credits with Writesonic.",
    description: "An AI writing platform for articles, marketing copy and SEO-focused content workflows.",
    bestFor: "SEO-oriented article and copy drafting",
    capabilities: [
      "Article generation",
      "SEO tools",
      "Brand voice",
      "Bulk content"
    ],
    useCases: [
      "Blog drafts",
      "SEO briefs",
      "Marketing copy"
    ],
    pros: [
      "Content workflow features",
      "SEO orientation",
      "Broad template range"
    ],
    cons: [
      "Output needs fact-checking",
      "Quality varies"
    ],
    tags: ["SEO", "Articles", "Blogging", "Marketing"],
    url: "https://writesonic.com",
    featured: false
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    logo: "11",
    category: "audio",
    pricing: "Freemium",
    pricingNote: "Free and paid plans with usage limits. Check ElevenLabs for current terms.",
    description: "An AI audio platform for realistic text-to-speech, voice cloning and dubbing.",
    tagline: "Voices that sound human.",
    bestFor: "Natural voice generation and dubbing",
    capabilities: [
      "Text-to-speech",
      "Voice cloning",
      "Dubbing",
      "Voice library"
    ],
    useCases: [
      "Narration",
      "Audiobooks",
      "Localized video"
    ],
    pros: [
      "Natural-sounding voices",
      "Strong language coverage",
      "Developer API"
    ],
    cons: [
      "Usage limits and costs scale",
      "Voice cloning requires consent and care"
    ],
    tags: ["Voice", "TTS", "Dubbing", "Audio"],
    url: "https://elevenlabs.io",
    featured: true
  },
  {
    id: "suno",
    name: "Suno",
    logo: "Su",
    category: "audio",
    pricing: "Freemium",
    pricingNote: "Free and paid plans. Rights and commercial use depend on your plan.",
    description: "An AI music platform that generates songs from short text prompts, including vocals and instrumentation.",
    bestFor: "Prompt-to-song music creation",
    capabilities: [
      "Text-to-song",
      "Vocals and lyrics",
      "Style prompts",
      "Song extensions"
    ],
    useCases: [
      "Music ideas",
      "Social content",
      "Creative experiments"
    ],
    pros: [
      "Fast song generation",
      "Accessible to non-musicians",
      "Wide style range"
    ],
    cons: [
      "Rights depend on plan",
      "Fine control is limited"
    ],
    tags: ["Music", "Songs", "Vocals", "Generation"],
    url: "https://suno.com",
    featured: false,
    trending: 2
  },
  {
    id: "udio",
    name: "Udio",
    logo: "Ud",
    category: "audio",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Confirm current licensing with Udio.",
    description: "An AI music generator for creating original tracks from prompts, with tools for extending and refining songs.",
    bestFor: "Iterative AI music production",
    capabilities: [
      "Prompt-to-music",
      "Vocals",
      "Song extensions",
      "Audio export"
    ],
    useCases: [
      "Music prototyping",
      "Content soundtracks",
      "Creative play"
    ],
    pros: [
      "Strong audio quality",
      "Iterative music workflow",
      "Simple prompts"
    ],
    cons: [
      "Licensing varies by plan",
      "Limited traditional editing"
    ],
    tags: ["Music", "Tracks", "Vocals", "Production"],
    url: "https://www.udio.com",
    featured: false
  },
  {
    id: "adobe-podcast",
    name: "Adobe Podcast",
    logo: "Ap",
    category: "audio",
    pricing: "Free",
    pricingNote: "Free web tools with an Adobe account. Features and limits can change.",
    description: "A web-based audio tool from Adobe focused on improving spoken audio and simplifying podcast production.",
    bestFor: "Speech cleanup and podcast audio",
    capabilities: [
      "Speech enhancement",
      "Noise reduction",
      "Browser recording",
      "Simple editing"
    ],
    useCases: [
      "Podcast cleanup",
      "Interview audio",
      "Voice recordings"
    ],
    pros: [
      "Impressively clean speech",
      "Free web access",
      "Easy workflow"
    ],
    cons: [
      "Focused on speech, not music",
      "Feature set varies"
    ],
    tags: ["Podcast", "Speech", "Enhance", "Audio"],
    url: "https://podcast.adobe.com",
    featured: false
  },
  {
    id: "landr",
    name: "LANDR",
    logo: "Ln",
    category: "audio",
    pricing: "Freemium",
    pricingNote: "Free tools with paid subscriptions. Check LANDR for current plans.",
    description: "A music production platform with AI mastering, plugins and sample tools for creators.",
    bestFor: "AI mastering and independent music production",
    capabilities: [
      "AI mastering",
      "Plugin bundle",
      "Samples",
      "Release tools"
    ],
    useCases: [
      "Track mastering",
      "Home studio workflows",
      "Release preparation"
    ],
    pros: [
      "Fast mastering",
      "Integrated production tools",
      "Accessible to independent artists"
    ],
    cons: [
      "Subscription for full features",
      "Automated mastering has limits"
    ],
    tags: ["Mastering", "Music", "Plugins", "Samples"],
    url: "https://www.landr.com",
    featured: false
  },
  {
    id: "notion-ai",
    name: "Notion AI",
    logo: "No",
    category: "productivity",
    pricing: "Paid",
    pricingNote: "AI features are an add-on or included in selected Notion plans. Check Notion for details.",
    description: "AI features inside Notion for writing, summarizing, search and workspace Q&A.",
    bestFor: "AI assistance inside a connected workspace",
    capabilities: [
      "Writing assistance",
      "Summaries",
      "Workspace Q&A",
      "AI meeting notes"
    ],
    useCases: [
      "Team docs",
      "Knowledge bases",
      "Meeting follow-ups"
    ],
    pros: [
      "Lives where your docs live",
      "Useful search across the workspace",
      "Flexible workspace"
    ],
    cons: [
      "Add-on cost",
      "AI features tied to Notion plans"
    ],
    tags: ["Notes", "Workspace", "Docs", "Teams"],
    url: "https://www.notion.com/product/ai",
    featured: false
  },
  {
    id: "zapier",
    name: "Zapier",
    logo: "Za",
    category: "productivity",
    pricing: "Freemium",
    pricingNote: "Free and paid plans with task limits. Check Zapier for current pricing.",
    description: "An automation platform that connects apps and uses AI to help build and run workflows.",
    bestFor: "No-code automation across apps",
    capabilities: [
      "App integrations",
      "Automated workflows",
      "AI steps",
      "Workflow templates"
    ],
    useCases: [
      "Automating repetitive tasks",
      "Connecting tools",
      "AI-powered operations"
    ],
    pros: [
      "Huge integration library",
      "No-code automation",
      "Reliable workflows"
    ],
    cons: [
      "Task limits on free and paid tiers",
      "Complex automations can get costly"
    ],
    tags: ["Automation", "Integrations", "Workflows", "No-code"],
    url: "https://zapier.com",
    featured: false
  },
  {
    id: "otter",
    name: "Otter.ai",
    logo: "Ot",
    category: "productivity",
    pricing: "Freemium",
    pricingNote: "Free and paid plans with transcription limits. Check Otter for current minutes.",
    description: "An AI meeting assistant that transcribes conversations, generates notes and highlights action items.",
    bestFor: "Automatic meeting notes and transcripts",
    capabilities: [
      "Live transcription",
      "Meeting summaries",
      "Action items",
      "Searchable notes"
    ],
    useCases: [
      "Team meetings",
      "Lectures",
      "Interviews"
    ],
    pros: [
      "Automatic notes",
      "Searchable transcripts",
      "Integrates with meeting tools"
    ],
    cons: [
      "Transcription accuracy varies",
      "Free minutes are limited"
    ],
    tags: ["Meetings", "Transcription", "Notes", "Teams"],
    url: "https://otter.ai",
    featured: false
  },
  {
    id: "gamma",
    name: "Gamma",
    logo: "Ga",
    category: "productivity",
    pricing: "Freemium",
    pricingNote: "Free credits with paid plans. Check Gamma for current limits and features.",
    description: "An AI tool for creating presentations, documents and simple websites from prompts or outlines.",
    bestFor: "Fast presentations and visual documents",
    capabilities: [
      "AI slide generation",
      "Templates",
      "Web publishing",
      "Collaboration"
    ],
    useCases: [
      "Pitch decks",
      "Reports",
      "Quick websites"
    ],
    pros: [
      "Fast first drafts",
      "Clean visual output",
      "Easy sharing"
    ],
    cons: [
      "Less control than traditional design tools",
      "Brand customization may be limited"
    ],
    tags: ["Presentations", "Slides", "Documents", "Publishing"],
    url: "https://gamma.app",
    featured: false
  },
  {
    id: "clickup-ai",
    name: "ClickUp AI",
    logo: "Cl",
    category: "productivity",
    pricing: "Paid",
    pricingNote: "AI features are an add-on or included in selected ClickUp plans. Check ClickUp for details.",
    description: "AI features within ClickUp for writing, summarizing and managing project work.",
    bestFor: "AI assistance in project management",
    capabilities: [
      "Task drafting",
      "Summaries",
      "Project Q&A",
      "Workflow assistance"
    ],
    useCases: [
      "Project updates",
      "Team docs",
      "Task planning"
    ],
    pros: [
      "Integrated with project management",
      "Useful for ClickUp teams",
      "Reduces repetitive work"
    ],
    cons: [
      "Requires ClickUp and an AI add-on or plan",
      "Value depends on team adoption"
    ],
    tags: ["Projects", "Tasks", "Teams", "Workflows"],
    url: "https://clickup.com",
    featured: false
  },
  {
    id: "meshy",
    name: "Meshy",
    logo: "Me",
    category: "threed",
    pricing: "Freemium",
    pricingNote: "Free and paid plans with generation credits. Check Meshy for current limits.",
    description: "An AI 3D generation platform for creating textured 3D models from text or images.",
    bestFor: "Text and image-to-3D assets",
    capabilities: [
      "Text-to-3D",
      "Image-to-3D",
      "Texture generation",
      "Multiple export formats"
    ],
    useCases: [
      "Game assets",
      "Prototyping",
      "Concept models"
    ],
    pros: [
      "Fast model generation",
      "Texture workflow included",
      "Accessible interface"
    ],
    cons: [
      "Topology and quality need cleanup",
      "Plan limits on exports"
    ],
    tags: ["3D models", "Text-to-3D", "Textures", "Game assets"],
    url: "https://www.meshy.ai",
    featured: false,
    trending: 6
  },
  {
    id: "spline",
    name: "Spline",
    logo: "Sp",
    category: "threed",
    pricing: "Freemium",
    pricingNote: "Free and paid plans are offered. Check Spline for current export and team limits.",
    description: "A collaborative 3D design tool for building interactive scenes and web-ready 3D experiences.",
    bestFor: "Interactive web-ready 3D scenes",
    capabilities: [
      "3D modeling",
      "Interactive scenes",
      "Web export",
      "Collaboration"
    ],
    useCases: [
      "Product visuals",
      "Interactive web 3D",
      "Motion experiments"
    ],
    pros: [
      "Web-first workflow",
      "Approachable interface",
      "Interactive output"
    ],
    cons: [
      "Not a full 3D production suite",
      "Performance depends on scene complexity"
    ],
    tags: ["3D", "Web", "Interactive", "Design"],
    url: "https://spline.design",
    featured: false
  },
  {
    id: "tripo",
    name: "Tripo AI",
    logo: "Tr",
    category: "threed",
    pricing: "Freemium",
    pricingNote: "Free and paid plans with credits. Verify current limits with Tripo.",
    description: "An AI 3D model generator that turns text prompts or images into usable 3D assets.",
    bestFor: "Quick 3D asset ideation",
    capabilities: [
      "Text-to-3D",
      "Image-to-3D",
      "Model refinement",
      "Export options"
    ],
    useCases: [
      "Asset ideation",
      "Game props",
      "3D prototyping"
    ],
    pros: [
      "Quick asset creation",
      "Simple workflow",
      "Multiple export options"
    ],
    cons: [
      "AI models need cleanup",
      "Best for props and concepts"
    ],
    tags: ["3D", "Assets", "Generation", "Game props"],
    url: "https://www.tripo3d.ai",
    featured: false
  },
  {
    id: "rodin",
    name: "Rodin",
    logo: "Ro",
    category: "threed",
    pricing: "Freemium",
    pricingNote: "Free credits with paid plans. Check Hyper3D for current generation limits.",
    description: "A 3D generation platform from Hyper3D for creating detailed models from text and images.",
    bestFor: "Detailed 3D concept models",
    capabilities: [
      "Text-to-3D",
      "Image-to-3D",
      "High-detail meshes",
      "Texture generation"
    ],
    useCases: [
      "Character concepts",
      "Product models",
      "Creative 3D"
    ],
    pros: [
      "Detailed output",
      "Flexible input options",
      "Useful for concepting"
    ],
    cons: [
      "Generation limits and credits",
      "Production cleanup may be needed"
    ],
    tags: ["3D", "Characters", "Textures", "Concept"],
    url: "https://hyper3d.ai",
    featured: false
  },
  {
    id: "kaedim",
    name: "Kaedim",
    logo: "Kd",
    category: "threed",
    pricing: "Paid",
    pricingNote: "Paid service with project-based options. Check Kaedim for current offerings.",
    description: "A 3D asset creation service that converts 2D art into production-ready 3D models with human review options.",
    bestFor: "2D art to production-ready 3D assets",
    capabilities: [
      "2D-to-3D conversion",
      "Human-in-the-loop review",
      "Game-ready assets",
      "Style consistency"
    ],
    useCases: [
      "Game production",
      "Asset pipelines",
      "Scaling 3D content"
    ],
    pros: [
      "Production-oriented workflow",
      "Consistent results",
      "Saves modeling time"
    ],
    cons: [
      "Paid service",
      "Not instant self-serve for every project"
    ],
    tags: ["Game-ready", "2D-to-3D", "Production", "Assets"],
    url: "https://www.kaedim3d.com",
    featured: false
  }
];
