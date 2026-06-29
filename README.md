# Buy Me a Chai

**The headless tip jar. Bring your own payment gateway.**

A static, self-hosted supporter page where *you* own the gateway, the domain, the deployment, and every rupee. Built for Indian developers and creators.

---

## Quick Start

1. Clone this repo
2. Edit `chai.config.js` with your name, bio, and payment details
3. Deploy to Vercel / Netlify / GitHub Pages

```bash
git clone https://github.com/yourusername/buy-me-a-chai
cd buy-me-a-chai
npm install
npm run dev
```

---

## Configuration

All settings live in `chai.config.js`:

- **Profile** — name, avatar, bio, story, projects, socials
- **Gateway** — `razorpay`, `dodo`, or `manual-links`
- **UPI** — enable UPI direct with your UPI ID
- **Currency** — set your native currency and display currency

---

## Supported Gateways

| Gateway | Type |
|---|---|
| Razorpay | SDK (Tier 2) |
| Dodo Payments | Redirect (Tier 1) |
| Manual Links | Any payment link |
| UPI Direct | QR / deep link |

To add a new gateway, implement `src/gateways/yourgateway.js` following the contract in `gateway.md`.

---

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## License

MIT
