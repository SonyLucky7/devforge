# The 52 AI Tells Field Guide (UI, Copywriting, Code & Docs)

Compiled from web design audits, linguistic AI-writing catalogs (`WP:AISIGNS`), and senior engineering code reviews. Use this guide to audit any deliverable before shipping.

---

## Part 1: 16 Visual & UI AI Tells

| # | AI Tell (Dead Giveaway) | Human-Crafted Fix |
| :-: | :--- | :--- |
| 1 | Purple/indigo-to-blue diagonal gradients & glowing hero orbs | Matte neutral canvas + 1 restrained, low-saturation architectural accent |
| 2 | Neon cyan, acid lime, phosphor green, or glowing `box-shadow` halos on dark UI | Calm matte tones (`#1F3A5F`, `#1E4D3B`, `#9A3B26`, `#18181B`) with crisp 1px borders |
| 3 | Faint glowing cyber-gridlines behind every dark section | Clean solid surface separation (`#FAFAFA` vs `#F3F4F6`, or matte `#121417` vs `#1A1D22`) |
| 4 | Identical 3-column feature cards with thin-line icons in tinted squares | Vary layout rhythm (split rows, dense spec tables, asymmetric sections) |
| 5 | ALL-CAPS "kicker/eyebrow" above every single section (`✨ OUR FEATURES`) | Direct, plain section headings; reserve small labels for true metadata only |
| 6 | One random italic serif word inside a sans headline (*"Build something* **beautiful***") | Use bold or italic within the same font family |
| 7 | Sparkle (`✨`), rocket (`🚀`), fire (`🔥`) emojis in hero badges and headings | Plain typography or restrained monochrome icon glyphs |
| 8 | Generic `Inter` + `slate-900` + heavy glassmorphism (`backdrop-filter`) everywhere | Deliberate type scale & surface contrast with solid-fill clarity |
| 9 | Unmotivated floating, pulsing dots, and slow scroll-fade on every block | Static readability for text; fast 140ms state feedback on interactive buttons/inputs only |
| 10 | Giant centered hero overflowing the initial viewport (CTA hidden below fold) | Asymmetric split hero fitting inside `100dvh` with concise subtext (<=20 words) |
| 11 | Multi-line wrapped CTA buttons or duplicate CTAs ("Get Started" + "Try Free") | Short 2–3 word single-line CTAs; one consistent label per action |
| 12 | Empty blank tile in a Bento grid | Exact grid cell count matching real content items |
| 13 | Rainbow status badges (5 unrelated bright colors on one page) | Semantic muted tints (neutral slate, muted forest, muted ochre) |
| 14 | Fake social proof (`"4.9/5 from 10,000+ teams"`, `"Sarah Chen, CTO at Acme"`) | Real verified metrics (test counts, build size, real docs) or omit social proof entirely |
| 15 | Unstyled missing states (no focus ring, no empty/error/loading states) | Full keyboard `:focus-visible`, clear inline errors, realistic empty & loading states |
| 16 | Low-contrast gray placeholder text used instead of `<label>` | Explicit visible `<label>` above every input passing WCAG 2.2 AA (`>= 4.5:1`) |

---

## Part 2: 16 Copywriting & Prose AI Tells

| # | AI Tell | Before (AI-Looking) | After (Human-Written) |
| :-: | :--- | :--- | :--- |
| 17 | Banned filler verbs (`delve`, `elevate`, `unleash`, `foster`, `embark`) | "Elevate your workflow and unleash AI potential" | "Install 25 skills for 14 coding agents in one command" |
| 18 | Banned nouns (`tapestry`, `landscape`, `realm`, `testament`, `synergy`) | "A rich tapestry of modern dev tools" | "25 Markdown skills covering web, mobile, games, and security" |
| 19 | Banned hype adjectives (`seamless`, `robust`, `cutting-edge`, `holistic`, `pivotal`) | "Seamless, robust, cutting-edge routing" | "Routes tasks in under 5ms and cuts token use by 75–95%" |
| 20 | Negative parallelism (*"It's not just X — it's Y"*) | "This isn't just a CLI — it's a paradigm shift" | "This CLI detects installed agents and writes verified skill files" |
| 21 | Compulsive Rule of Three in every sentence | "Fast, reliable, and scalable for modern teams" | "Installs in under 1 second offline" |
| 22 | Em-dash (`—`) overuse in every paragraph | "Built for speed — with zero bloat — so teams ship faster" | "Built for speed with zero runtime bloat. Teams install once and ship." |
| 23 | Dangling `-ing` participial fluff | "...ensuring optimal performance while fostering maintainability" | "Reduces bundle size by 42 KB and removes duplicate fetches" |
| 24 | Compulsive summary openings (`Overall,`, `In conclusion,`, `Ultimately,`) | "Ultimately, by leveraging UACMS, developers gain..." | Delete the sentence; end on the concrete fact or command |
| 25 | Generic "In today's fast-paced digital world..." intro | "In today's rapidly evolving software landscape..." | Start directly with the problem being solved |
| 26 | Failing the Competitor Swap Test | "The smarter way to build great software" | "Auto-detects 14 agents, hashes 56 files with SHA-256, runs offline" |
| 27 | Emoji section headers (`🚀 Getting Started`, `✨ Key Features`) | `## ✨ Amazing Features` | `## Capabilities` |
| 28 | Bold lead-in repetition on 12 consecutive bullets | `**Fast:** ...` `**Secure:** ...` `**Simple:** ...` | Vary sentence structure or use a compact table |
| 29 | Hedging bloat ("It is important to note that...") | "It is worth noting that Node 20 is required" | "Requires Node.js 20+." |
| 30 | Exclamation-mark hype in technical docs | "Happy coding! You're all set to build amazing apps!" | "Run `uacms status` to verify the installation." |
| 31 | Symmetrical 2-sentence paragraphs everywhere | Every section identical length (42 words each) | Mix crisp 1-line statements, tables, code blocks, and short paragraphs |
| 32 | Vague unmeasured claims ("blazingly fast", "enterprise-grade") | "Blazingly fast enterprise security" | "Zero third-party scripts, path-traversal guards, 0 npm advisories" |

---

## Part 3: 12 Code & Architecture AI Tells

| # | AI Tell | Human Engineer Practice |
| :-: | :--- | :--- |
| 33 | Narrating comments (`// Loop through users`, `// Return true`) | Delete obvious comments; explain only non-obvious invariants or edge-case constraints |
| 34 | Over-abstracted factories (`DataProcessorManagerStrategy`) for tiny logic | Write direct functions/modules; introduce abstractions only on the second real use case |
| 35 | Blanket `try/catch` swallowing exceptions (`catch (e) { return []; }`) | Catch specific expected errors; surface or propagate unexpected failures cleanly |
| 36 | Chatty production logs (`console.log("Successfully saved user!")`) | Structured logger with levels and correlation IDs, or silence on normal paths |
| 37 | Hallucinated API flags or deprecated library syntax | Inspect `package.json`, TypeScript definitions, and current official docs before coding |
| 38 | Drive-by reformatting of unrelated files in a small PR | Surgical diff touching only lines required for the change |
| 39 | Generic textbook identifiers (`foo`, `bar`, `tempData`, `handleClick1`) | Domain-accurate names (`installPlan`, `verifyChecksums`, `billingWebhook`) |
| 40 | Fake mock data / `TODO: implement later` left inside production functions | Implement real logic or explicitly mark unsupported capabilities |
| 41 | Redundant runtime checks duplicating TypeScript guarantees everywhere | Validate strictly at untrusted system boundaries (HTTP, CLI, disk, env); trust internal types |
| 42 | Copy-pasting identical boilerplate across 5 files instead of 1 focused helper | Extract a small, single-purpose helper once duplication becomes real |
| 43 | Giant 600-line single-file components mixing fetch, state, validation, and styles | Clean cohesion by responsibility without fragmenting into 40 tiny 5-line files |
| 44 | Tests asserting mock wiring instead of actual observable behavior | Test real inputs, outputs, filesystem/DB side effects, and failure paths |

---

## Part 4: 8 Documentation, Git & Review AI Tells

| # | AI Tell | Human Standard |
| :-: | :--- | :--- |
| 45 | 10-page README for a simple utility without a working 3-line quickstart | Lead with what it does in 1 sentence + verified copy-paste quickstart |
| 46 | Unverified CLI flags or broken file links in docs | Execute every documented command and verify every relative link |
| 47 | Generic commit messages (`Update files`, `Fix issues`, `Enhance UI`) | Scoped, concrete messages (`fix(installer): block symlink escape outside target root`) |
| 48 | PR descriptions restating every single line of code changed | State problem, chosen approach, trade-offs, and exact verification commands run |
| 49 | Sycophantic code review replies (`"Great point! You're totally right!"`) | Verify the feedback technically; confirm with a test or push back with evidence |
| 50 | Invented version numbers, benchmarks, or star counts | Cite only live-measured outputs and verified command runs |
| 51 | Copy-pasted boilerplate `CONTRIBUTING.md` referencing wrong commands | Reference exact repository scripts (`npm run verify`, `npm test`) |
| 52 | Claiming "fixed" or "all tests pass" without running commands after final edit | Run verification after the last edit and report exact observed counts |
