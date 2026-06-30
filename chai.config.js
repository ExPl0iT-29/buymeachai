/**
 * Buy Me a Chai Configuration — The single source of truth for your page.
 * Edit this file and deploy to see changes.
 */
export default {
  // --- Profile Identity ---
  name: "Tushar Satpute",
  avatar: "/avatar.png",
  bio: "Building open-source tools and web apps ☕",

  // Public narrative and mission statement
  story: "I build open-source tools, design web interfaces, and write about software development. Your support helps me stay independent and keep building free tools for the community.",

  // Showcase gallery (empty [] to hide)
  images: [],

  // Featured projects list
  projects: [
    {
      name: "Buy Me a Chai",
      description: "A self-hostable, gateway-agnostic supporter page for Indian developers.",
      link: "https://github.com/ExPl0iT-29/buymeachai",
      image: ""
    },
    {
      name: "deslop",
      description: "Audit and clean AI-generated marketing copy, buzzwords, and slop from codebases.",
      link: "https://github.com/ExPl0iT-29/deslop",
      image: ""
    },
    {
      name: "take-a-test",
      description: "An interactive application for taking and managing assessments.",
      link: "https://github.com/ExPl0iT-29/take-a-test",
      image: ""
    },
    {
      name: "learn-vim",
      description: "An interactive platform to learn and master Vim keybindings and motions.",
      link: "https://github.com/ExPl0iT-29/learn-vim",
      image: ""
    },
    {
      name: "idea-dumpster",
      description: "A digital canvas to quickly dump, organize, and filter raw thoughts and project drafts.",
      link: "https://github.com/ExPl0iT-29/idea-dumpster",
      image: ""
    },
    {
      name: "cooper-protocol",
      description: "A secure implementation of the Cooper cryptographic protocol.",
      link: "https://github.com/ExPl0iT-29/cooper-protocol",
      image: ""
    }
  ],

  // Social handles (keys match Lucide icons)
  socials: {
    github: "ExPl0iT-29",
    twitter: "expl00it_",
    linkedin: "tushar-satpute29",
    website: "https://explooit.is-a.dev/",
  },

  // --- Payment Infrastructure ---
  gateway: "razorpay", // Options: "razorpay", "dodo", "manual-links", null (for UPI direct only)

  /**
   * IMPORTANT: Use PUBLIC Keys only.
   * This file is visible to everyone once deployed.
   */
  gatewayKey: "rzp_test_T7U9DR6fgnbnlT",

  // Required ONLY if gateway is "manual-links"
  paymentLinks: {
    // 167: "https://rzp.io/l/link-for-167-inr",
    // 418: "https://rzp.io/l/link-for-418-inr",
  },

  // UPI Direct
  upi: {
    enabled: true,
    id: "tusharsatpute@upi",
    name: "Tushar Satpute",
  },

  // Dual-Currency Logic
  currency: "INR",          // Your gateway's native currency
  displayCurrency: "USD",   // Global display currency for supporters
  exchangeRate: 83.5,       // Conversion factor: 1 USD = X INR

  // Suggested amounts in USD (automatically converted to native currency)
  suggestedAmounts: [2, 5, 10, 25],
  defaultAmount: 5,

  accentColor: "#8B5E3C",
  thankYouMessage: "Thank you so much! Your support keeps me going.",

  // --- Admin & Security ---
  showSetup: true,

  /**
   * If set, access wizard via: /#setup?key=YOUR_KEY
   */
  setupKey: "changeme",
}
