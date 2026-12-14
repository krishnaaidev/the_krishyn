# THE KRISHYN

**Beyond Code. Beyond Creativity.**

An independent multidisciplinary digital creative studio founded by **Suman Krishna**, uniting Web & Mobile Application Development, Applied AI/ML Solutions, Brand & Graphic Design, Photography, Videography & Cinematography, and Creative Digital Experiments.

---

## Tech Stack

- **Framework:** Next.js (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (Midnight Black `#0B0B0D`, Charcoal `#171719`, Ivory `#F5F3EF`, Pure White `#FFFFFF`, Electric Lime `#C5F467`, Silver Grey `#8C8C94`)
- **3D & Motion:** Three.js, React Three Fiber, Drei, Framer Motion, Lenis
- **Backend & Auth:** Firebase Authentication, Cloud Firestore, Firebase Storage, Firebase App Check
- **Validation & Email:** Zod, Resend (server-side only)

---

## Local Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and fill in your Firebase and Resend keys:

   ```bash
   cp .env.example .env.local
   ```

   > **Note:** The public site renders cleanly with clearly labelled `[Sample Demo]` fallback data even before Firebase credentials are added. Firebase credentials are required for live Firestore persistence, Storage uploads, `/api/contact` Firestore writes, and `/admin` authentication.

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Typecheck, lint, and production build:**

   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

## Routes

### Public
- `/` — Homepage (3D Interactive Hero, Intro, Services, Selected Work, Creative Showcase, Founder, Contact CTA)
- `/about` — Agency story, principles, approach, founder profile
- `/services` & `/services/[slug]` — Six core studio capabilities and detail pages
- `/work` & `/work/[slug]` — Portfolio grid and reusable case study template
- `/photography` — Masonry photography archive with category filters & fullscreen lightbox
- `/films` — Video & cinematography showcase with YouTube, Vimeo, and self-hosted playback
- `/playground` — Interactive creative coding & typography lab
- `/contact` — Validated project enquiry form with spam/rate-limit protection & email notifications

### Protected Admin (`/admin`)
- `/admin` — Dashboard statistics & quick actions
- `/admin/projects` — Full Project & Case Study CRUD
- `/admin/services` — Services CRUD
- `/admin/gallery` — Multi-upload Photography management & reordering
- `/admin/films` — Films CRUD
- `/admin/enquiries` — Enquiry search, filtering, details, and status updates
- `/admin/testimonials` — Testimonials CRUD
- `/admin/settings` — Agency details, social links, founder bio, homepage copy, SEO metadata

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Firebase provisioning, admin account setup, GitHub, and Vercel deployment instructions.
