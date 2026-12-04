# Avinya Foundation website

React + Vite, Tailwind CSS, Framer Motion, React Router, Lucide, Swiper and React Hook Form.

## Run locally

```powershell
npm ci
npm run dev
```

```powershell
npm run lint
npm run build
npm run preview
```

Use Node.js 22 or newer. Vite outputs the production website to `dist/`.
The hosting platform must serve `index.html` for application routes. Keep real asset requests mapped to their files. The Sites manifest is `.openai/hosting.json`.

## Content and architecture

- `src/data/content.js`: organisation details, programmes, team, FAQs and source documents.
- `src/components/Common.jsx`: shared layout, accessible navigation, validated enquiry form and reusable display components.
- `src/pages/Home.jsx`: homepage and programme concept carousel.
- `src/pages/Pages.jsx`: content routes, gallery, contribution enquiry and policy information.
- `src/services/enquiries.js`: WhatsApp link builder. No backend credentials or payments.
- `src/styles.css`: responsive design system, including reduced-motion preferences.
- `scripts/generate-seo.mjs`: sitemap and robots generation. Update the origin here and in `src/App.jsx` and `index.html` when an official domain is confirmed.

## Integration status

Contact, volunteer and donation forms validate input and prepare an enquiry locally. The visitor must review and send it through WhatsApp. No message is sent automatically, no database stores entries, and no payment is processed. The number was supplied by the owner; WhatsApp availability must be confirmed by the Foundation. Telephone contact is also provided.

Before adding a form backend, agree the data handling, retention, access, spam protection and privacy policy. Before enabling payments, supply verified recipient details, gateway configuration, receipt workflow and approved donation/refund terms. Do not add credentials to client-side code.

There are no invented beneficiary totals, testimonials, dated events, tax exemptions or certification claims. The policy pages explicitly remain drafts requiring approval. See `CONTENT_REVIEW.md` for source decisions and missing official information.

## Assets

The supplied source logo and portraits are retained in `public/assets`. WebP derivatives are used by the frontend. `education.webp` and `health.webp` are original AI-generated illustrative scenes and are labeled wherever displayed. They must not be presented as actual programme or beneficiary photographs.

The unrelated portrait `sidhart3.jpeg` is retained but not assigned to a team member because its subject was not identified. The President's identity is grounded in the supplied mission document and associated portraits.
