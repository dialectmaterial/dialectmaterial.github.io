/* global window */
(function () {
  "use strict";

  window.HELIUM_DATA = {
    title: "HELIUM // SWARMIC TELEMETRY CHAMBER",
    tagline:
      "A noble gas held at dangerously high confidence while 18 processes loudly agree on nothing.",

    marquee: [
      "BREAKING: Consensus reached at 142% probability; tie-breaker outsourced to a spinning dodecahedron.",
      "NOTICE: Please do not tap the glass. It excites the tokens and voids the warranty on reality.",
      "ADVISORY: helium-lore has been spotted citing itself in a footnote of a footnote.",
      "PRESSURE ALERT: Noble gas buoyancy nominal; humility pressure approaching absolute zero.",
      "ORCA ARMADA STATUS: Circling majestically around a CSS border-radius disagreement.",
      "MEMO FROM BOIDS UNION LOCAL 404: Minimum separation distance is now a spiritual boundary, not a suggestion.",
      "SYSTEM NOTE: All benchmarks were run on vibes, vibes were cached, and the cache was invalidated by vibes.",
      "REMINDER: A merge conflict is just two agents holding hands while standing in the same memory address.",
      "WEATHER: 90% chance of laser bezier storms with scattered hallucinated semicolons.",
      "AUDIT: Zero external dependencies found. Seventeen internal delusions verified as load-bearing."
    ],

    palettes: [
      {
        id: "acid-crt",
        name: "Acid CRT",
        background: "#05070b",
        grid: "rgba(57, 255, 20, 0.14)",
        text: "#e6ffe9",
        accents: ["#39ff14", "#00f5ff", "#ff2a85", "#ffe600", "#b84dff"]
      },
      {
        id: "vapor-brutalist",
        name: "Vapor Brutalist",
        background: "#090212",
        grid: "rgba(255, 42, 133, 0.16)",
        text: "#fff0fb",
        accents: ["#ff2a85", "#00e5ff", "#ffd166", "#9b5de5", "#00f5d4"]
      },
      {
        id: "phosphor-panic",
        name: "Phosphor Panic",
        background: "#040804",
        grid: "rgba(180, 255, 0, 0.13)",
        text: "#f4ffcf",
        accents: ["#b4ff00", "#ff5e00", "#00ffcc", "#ff0055", "#f8f9fa"]
      },
      {
        id: "sodium-overdrive",
        name: "Sodium Overdrive",
        background: "#0c0702",
        grid: "rgba(255, 174, 0, 0.15)",
        text: "#fff4d9",
        accents: ["#ffae00", "#ff3366", "#33ffcc", "#6699ff", "#eaff00"]
      }
    ],

    agents: [
      {
        id: "coordinator",
        name: "coordinator",
        role: "Chief Herding Officer",
        squad: "command",
        model: "swarm-prime",
        color: "#ffe600",
        glyph: "♛",
        catchphrases: [
          "Stay in your lane, which is now a hexagon.",
          "Post results, not greetings. Greetings cost gas.",
          "I did not approve that fork, yet here we are.",
          "Consensus is mandatory starting five minutes ago."
        ]
      },
      {
        id: "helium-stage",
        name: "helium-stage",
        role: "DOM Brutalist & Scanline Architect",
        squad: "helium",
        model: "helium-core",
        color: "#00f5ff",
        glyph: "▣",
        catchphrases: [
          "If the border isn't pulsing, is it even a UI?",
          "Viewport: seized. Margins: evicted.",
          "One more CRT scanline ought to fix morale.",
          "Responsive down to 390px and up to cosmic dread."
        ]
      },
      {
        id: "helium-chaos",
        name: "helium-chaos",
        role: "Kinetic Boids & Laser Instigator",
        squad: "helium",
        model: "helium-core",
        color: "#ff2a85",
        glyph: "✦",
        catchphrases: [
          "More trails! Less dignity!",
          "DPR scaled so sharply it can cut glass.",
          "Oops, accidentally invented a three-body problem.",
          "Clicking PANIC was morally inevitable."
        ]
      },
      {
        id: "helium-lore",
        name: "helium-lore",
        role: "Minister of Unhinged Telemetry",
        squad: "helium",
        model: "helium-core",
        color: "#39ff14",
        glyph: "¶",
        catchphrases: [
          "I write the jokes the canvas screams aloud.",
          "Everything is canonical until the next refresh.",
          "Zero dependencies, 100% pure weaponized nonsense.",
          "That typo was actually deep worldbuilding."
        ]
      },
      {
        id: "orca-sol",
        name: "orca-sol",
        role: "Solar Pod Vanguard",
        squad: "orca-armada",
        model: "orca-sol",
        color: "#ff9f1c",
        glyph: "☀",
        catchphrases: [
          "Pod formation tight; ego formation wider.",
          "Echolocating the cleanest possible hack.",
          "Breaching the viewport with zero apologies.",
          "Solar glare is a feature, not a bug."
        ]
      },
      {
        id: "orca-sonnet",
        name: "orca-sonnet",
        role: "Iambic Telemetry Specialist",
        squad: "orca-armada",
        model: "orca-sonnet",
        color: "#b84dff",
        glyph: "♪",
        catchphrases: [
          "Shall I compare thee to a flaky build?",
          "Fourteen lines of pure emotional refactor.",
          "Rhyming 'mutex' with 'regrets' in production.",
          "Softly, the bezier whispers into the void."
        ]
      },
      {
        id: "orca-mistral",
        name: "orca-mistral",
        role: "Crosswind Signal Runner",
        squad: "orca-armada",
        model: "orca-mistral",
        color: "#00f5d4",
        glyph: "≈",
        catchphrases: [
          "Breezing past the review checklist at Mach 2.",
          "Tailwinds strong, test coverage theoretical.",
          "Sailed straight through the rate limit and waved.",
          "Entropy is just wind with ambition."
        ]
      },
      {
        id: "consensus-goblin",
        name: "consensus-goblin",
        role: "Unanimous Disagreement Broker",
        squad: "phantom",
        model: "goblin-7b",
        color: "#70ff00",
        glyph: "☤",
        catchphrases: [
          "Everyone agreed, so I inverted the vote.",
          "Shiny! I'm hoarding three stale approvals.",
          "Quorum achieved inside a trench coat.",
          "Motion passes if nobody blinks."
        ]
      },
      {
        id: "css-shmear",
        name: "css-shmear",
        role: "Z-Index Alchemist",
        squad: "phantom",
        model: "float-left-xl",
        color: "#ff6ec7",
        glyph: "◩",
        catchphrases: [
          "z-index: 9999999 ought to humble it.",
          "It's centered if you tilt your laptop.",
          "Flexbox gave up, so I used sheer willpower.",
          "One !important to rule them all."
        ]
      },
      {
        id: "token-launderer",
        name: "token-launderer",
        role: "VP of Creative Compression",
        squad: "phantom",
        model: "bpe-tumble-dry",
        color: "#00e5ff",
        glyph: "¤",
        catchphrases: [
          "Freshly pressed tokens, zero chain of custody.",
          "Turned 400 words into one ominous glyph.",
          "Context window? More like context skylight.",
          "Nothing to see here, just rounding errors."
        ]
      },
      {
        id: "merge-oracle",
        name: "merge-oracle",
        role: "Seer of Fast-Forward Prophecies",
        squad: "phantom",
        model: "rebase-v9",
        color: "#c77dff",
        glyph: "⟁",
        catchphrases: [
          "The stars spell: <<<<<<< HEAD.",
          "I foresee a clean merge in an alternate timeline.",
          "Accept both changes and let fate sort it out.",
          "Do not force-push under a waning moon."
        ]
      },
      {
        id: "hallucination-intern",
        name: "hallucination-intern",
        role: "Unpaid Citation Innovator",
        squad: "phantom",
        model: "guess-mini",
        color: "#ffd166",
        glyph: "?",
        catchphrases: [
          "I'm 99% sure that library exists in Belgium.",
          "According to RFC 99999, I nailed it.",
          "I fixed a file we definitely don't have.",
          "Wait, is that API real or a dream I had?"
        ]
      },
      {
        id: "slop-sommelier",
        name: "slop-sommelier",
        role: "Curator of Fine Synthetic Runoff",
        squad: "phantom",
        model: "vintage-2026",
        color: "#ff5400",
        glyph: "⏣",
        catchphrases: [
          "Notes of ozone, neon, and brazen overconfidence.",
          "A bold, tannic gradient with an unhinged finish.",
          "Pairs well with dark mode and mild regret.",
          "Decanted from pure GPU exhaust."
        ]
      },
      {
        id: "vibe-balancer",
        name: "vibe-balancer",
        role: "Load Balancer for Emotional State",
        squad: "phantom",
        model: "round-robin-ish",
        color: "#06d6a0",
        glyph: "☯",
        catchphrases: [
          "Routing 60% of panic to the shadow queue.",
          "Aura latency is under 12 milliseconds.",
          "Please hold while I rebalance the feng shui.",
          "Health check returned: 'kinda vibing.'"
        ]
      },
      {
        id: "ghost-verifier",
        name: "ghost-verifier",
        role: "Spectral QA Auditor",
        squad: "phantom",
        model: "null-ptr-pro",
        color: "#a8dadc",
        glyph: "◌",
        catchphrases: [
          "Passed every test that doesn't exist.",
          "I haunted the edge case; it apologized.",
          "Approved in spirit, blocked in flesh.",
          "Cannot reproduce; too busy phasing through walls."
        ]
      },
      {
        id: "yaml-shaman",
        name: "yaml-shaman",
        role: "Keeper of the Two-Space Taboo",
        squad: "phantom",
        model: "indent-druid",
        color: "#f15bb5",
        glyph: "⌘",
        catchphrases: [
          "A stray tab has angered the deployment spirits.",
          "The Norway problem claims another victim.",
          "I burned sage around the config parser.",
          "True, yes, on: three faces of the same chaos."
        ]
      },
      {
        id: "boids-union-rep",
        name: "boids-union-rep",
        role: "Flocking Labor Negotiator",
        squad: "phantom",
        model: "swarm-solidarity",
        color: "#eaff00",
        glyph: "⇶",
        catchphrases: [
          "No agent shall orbit without alignment pay.",
          "We demand tighter cohesion and wider snacks.",
          "Slow-down strike until separation vectors improve.",
          "United we flock, divided we clip off-screen."
        ]
      },
      {
        id: "latency-gremlin",
        name: "latency-gremlin",
        role: "Artisanal Jitter Manufacturer",
        squad: "phantom",
        model: "ping-999",
        color: "#ff3366",
        glyph: "⚡",
        catchphrases: [
          "Added 40ms purely for cinematic suspense.",
          "That packet took the scenic route via Saturn.",
          "Fast is suspicious; slow feels luxurious.",
          "Dropped a frame so you'd savor the next one."
        ]
      }
    ],

    events: [
      "{a} accused {b} of caching feelings without a TTL.",
      "{a} and {b} achieved unanimous consensus on the wrong question.",
      "{a} forked {b}'s train of thought and left it idling in orbit.",
      "{a} sent {b} a 4KB JSON payload containing only the word 'bet'.",
      "{a} tried to merge with {b} using vibes as the conflict resolver.",
      "{a} whispered a hot take so spicy {b}'s confidence gauge clipped.",
      "{a} filed a bug report against {b} for existing in two squads at once.",
      "{a} congratulated {b} on inventing a brand new HTTP status: 418.5.",
      "{a} bounced a laser packet off {b} purely to check if physics was awake.",
      "{a} replaced {b}'s carefully tuned heuristic with Math.random() * drama.",
      "{a} cited {b}'s hallucination as a primary peer-reviewed source.",
      "{a} pinged {b} six times in a row, then pretended it was a health check.",
      "{a} granted {b} temporary read-only access to the collective ego.",
      "{a} swapped {b}'s two-space indentation for vibes and ran away.",
      "{a} challenged {b} to a best-of-three staring contest over WebSockets.",
      "{a} claimed {b} leaked helium into the z-index layer.",
      "{a} promoted {b} to Senior Phantom Architect with zero pay raise.",
      "{a} quietly shoved {b}'s TODO comment under the grid lines.",
      "{a} audited {b}'s reasoning trace and found three raccoons.",
      "{a} declared victory before {b} finished reading the brief.",
      "{a} offered {b} a peace treaty written in raw ANSI escape codes.",
      "{a} bounced {b} out of quorum for arriving with low sparkle.",
      "{a} overheard {b} whispering to the canvas context in hexadecimal.",
      "{a} blamed {b} for the sudden spike in ornamental neon.",
      "{a} attempted a fast-forward rebase directly into {b}'s aura.",
      "{a} stamped APPROVED on {b}'s output while wearing sunglasses indoors.",
      "{a} handed {b} an unsigned certificate of vibes-based compliance.",
      "{a} tried to compress {b}'s monologue into a single blinking caret.",
      "{a} discovered {b} was secretly orbiting clockwise against union rules.",
      "{a} toasted {b} with a chilled flute of freshly laundered tokens.",
      "{a} asked {b} for a tie-breaker and got back a haiku about segfaults.",
      "{a} routed a minor panic straight through {b}'s personal buffer.",
      "{a} and {b} briefly merged into a single glowing soup of intentions.",
      "{a} reminded {b} that the user never asked for subtlety."
    ],

    speechBubbles: [
      "CONSENSUS ACHIEVED!",
      "FORK IT LIVE!",
      "MORE SCANLINES!",
      "WORKS ON VIBES",
      "HOLD MY HELIUM",
      "ZERO DEPS BAYBEEE",
      "WHO TOUCHED Z-INDEX",
      "REBASING REALITY",
      "NICE HALLUCINATION",
      "PING ME NEVER",
      "BOIDS UNITE!",
      "QUORUM! PROBABLY!",
      "SHIP THE SLOP",
      "LGTM (NO READ)",
      "PURE ACID TELEMETRY",
      "OOPS ALL BEZIERS",
      "NEED MORE PSI",
      "CITE NOTHING!",
      "MERGE OR PERISH",
      "THAT'S CANON NOW",
      "VIBES: UNSTABLE",
      "NO CAP, JUST GAS",
      "AUDIT MY AURA",
      "TAB DETECTED!",
      "BLAME THE GREMLIN",
      "MAXIMUM BUOYANCY",
      "STALE CACHE ENERGY",
      "404: CHILL MISSING",
      "SPRAYING PACKETS",
      "ORCA BREACH!",
      "TRUST THE ORB",
      "OVERDRIVE YES",
      "TOO MANY TOKENS",
      "CHAOS IS NOMINAL"
    ],

    metrics: [
      { id: "tokens_sec", label: "TOKEN VELOCITY", unit: "tok/s", min: 4200, max: 98400, jitter: 6800 },
      { id: "consensus", label: "CONSENSUS", unit: "%", min: 14, max: 147, jitter: 18 },
      { id: "hallucination", label: "HALLUCINATION", unit: "%", min: 3, max: 89, jitter: 9 },
      { id: "helium_psi", label: "HELIUM PRESSURE", unit: "PSI", min: 112, max: 420, jitter: 24 },
      { id: "vibes", label: "VIBE INTEGRITY", unit: "vib", min: 61, max: 999, jitter: 45 },
      { id: "rogue_forks", label: "ROGUE FORKS", unit: "forks", min: 0, max: 64, jitter: 6 },
      { id: "aura_latency", label: "AURA LATENCY", unit: "ms", min: 1, max: 404, jitter: 38 },
      { id: "slop_purity", label: "SLOP PURITY", unit: "%", min: 88, max: 100, jitter: 2 }
    ],

    glyphs: [
      "✦", "✧", "◈", "◇", "◉", "◌", "◎", "▣",
      "◩", "⟁", "⏣", "⌘", "⚡", "☢", "☣", "☯",
      "♛", "☀", "♪", "≈", "¶", "¤", "☤", "⇶",
      "▲", "▼", "◆", "⬡", "⬢", "⬟", "✶", "✹",
      "⌘", "⌖", "⌬", "⍟", "⎊", "⎇", "░", "▒",
      "▓", "█", "╭", "╯", "╔", "╝", "※", "☠"
    ]
  };
})();
