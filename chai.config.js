/**
 * Buy Me a Chai Configuration — The single source of truth for your page.
 * Edit this file and deploy to see changes.
 */
export default {
  // --- Profile Identity ---
  name: "Your Name",
  avatar: "/avatar.png",
  bio: "Your short bio here ☕",

  // Public narrative and mission statement
  story: "Tell your story here. Why do you build? What are you working on? What does support mean to you?",

  // Showcase gallery (empty [] to hide)
  images: [],

  // Featured projects list
  projects: [
    {
      name: "Your Project",
      description: "A short description of what you built.",
      link: "https://github.com/yourusername/your-project",
      image: ""
    }
  ],

  // Social handles (keys match Lucide icons)
  socials: {
    github: "yourusername",
    twitter: "yourhandle",
    linkedin: "yourprofile",
    website: "https://yoursite.com",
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
    id: "yourname@upi",
    name: "Your Name",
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
