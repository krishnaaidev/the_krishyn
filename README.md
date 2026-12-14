<div align="center">

# THE KRISHYN.

### *Beyond Code. Beyond Creativity.*

An independent multidisciplinary digital creative studio founded by **Suman Krishna**, uniting full-stack software engineering, applied AI/ML, brand design, editorial photography, and cinematography.

[![Live Demo](https://img.shields.io/badge/Live%20Site-the--krishyn.vercel.app-C5F467?style=for-the-badge&logo=vercel&logoColor=0B0B0D)](https://the-krishyn.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-0B0B0D?style=for-the-badge&logo=nextdotjs&logoColor=F5F3EF)](https://nextjs.org)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-0B0B0D?style=for-the-badge&logo=threedotjs&logoColor=C5F467)](https://docs.pmnd.rs/react-three-fiber)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%26%20Auth-0B0B0D?style=for-the-badge&logo=firebase&logoColor=FFCA28)](https://firebase.google.com)

</div>

---

## Visual Preview

<table>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/hero.jpg" alt="THE KRISHYN 3D Interactive Hero" />
      <p align="center"><strong>3D Interactive Hero &amp; Multiverse Background</strong></p>
    </td>
    <td width="50%">
      <img src="./docs/screenshots/work.jpg" alt="THE KRISHYN 4-Column Work Portfolio" />
      <p align="center"><strong>4-Column Portfolio &amp; Case Studies</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/about.jpg" alt="THE KRISHYN About & Hybrid Editorial Layout" />
      <p align="center"><strong>Hybrid Dark &amp; Light Editorial Storytelling</strong></p>
    </td>
    <td width="50%">
      <img src="./docs/screenshots/contact.png" alt="THE KRISHYN Contact & Enquiry System" />
      <p align="center"><strong>Validated Project Enquiry &amp; Consent Flow</strong></p>
    </td>
  </tr>
</table>

---

## Core Highlights

- **Interactive 3D Experience:** React Three Fiber + Three.js sculptural hero orb and full-site 3D multiverse background with pointer parallax, scroll depth, WebGL fallback, and `prefers-reduced-motion` support.
- **Hybrid Dark + Light Design System:** High-contrast Midnight Black (`#0B0B0D`), Charcoal (`#171719`), Ivory (`#F5F3EF`), and Electric Lime (`#C5F467`) with a live Dark/Light theme toggle and adapted 3D material colors.
- **Complete Studio Showcase:**
  - `/work` & `/work/[slug]` — 4-column portfolio uniting engineering projects, designs, photography, and films with outcome metric cards.
  - `/designs` — Brand identity, UI/UX, and poster gallery with fullscreen lightbox.
  - `/photography` — Masonry visual archive with category filters and EXIF metadata.
  - `/films` — Adaptive 9:16, 1:1, and 16:9 video player supporting YouTube, Shorts, Vimeo, Google Drive, Instagram Reels, and MP4s.
  - `/blog` — Studio journal & engineering notes.
  - `/playground` — Interactive particle canvas and kinetic typography lab.
- **Protected Admin Dashboard (`/admin`):**
  - Server-verified Firebase Auth (`super_admin` claims) with no public signup.
  - Full Add / Edit / Delete CRUD for **Projects, Services, Designs, Gallery, Films, Blog, Enquiries, Testimonials, and Site Settings**.
  - Live **Visitor & Pageview Analytics** and immutable **Admin Audit Logs** (`adminLogs`).
- **Security & Accessibility:**
  - CSP, HSTS, `X-Frame-Options: DENY`, origin checks, IP rate limiting, input sanitization, IDOR guards, reCAPTCHA v3 support, cookie/analytics consent banner, skip-to-content link, `Cmd/Ctrl + K` site search, and print stylesheets.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| **3D & Motion** | Three.js, React Three Fiber, Drei, Framer Motion, Lenis |
| **Backend & Auth** | Firebase Authentication, Cloud Firestore, Firebase Admin SDK |
| **Validation & Email** | Zod, Resend (agency alert + client auto-reply) |
| **Deployment** | Vercel, GitHub, Firebase |

---

## Local Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   ```bash
   cp .env.example .env.local
   ```

   Populate your Firebase Client, Firebase Admin, and optional Resend / Cloudinary / reCAPTCHA keys in `.env.local`.

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Typecheck, lint, and production build:**

   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

For Firebase provisioning, Security Rules deployment, and Vercel setup, see [DEPLOYMENT.md](./DEPLOYMENT.md).

---

<div align="center">

**THE KRISHYN** — *Technology that works. Design that speaks. Stories that stay.*  
Built by **[Suman Krishna](https://sumankrishnaportfolio.netlify.app)** · [Instagram](https://instagram.com/the_krishyn) · [GitHub](https://github.com/krishnaaidev) · [LinkedIn](https://www.linkedin.com/in/suman-krishna-7a17a6275)

</div>
