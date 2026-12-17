# Manas Ranjan Lenka — Portfolio

Premium, responsive portfolio built with Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons. Includes dark/light theme switching.

## Run locally

1. Install Node.js 18.17+.
2. Extract this project.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

For a production build, run `npm run build` and `npm start`.

## Before publishing — important content checks

- The resume provided states **4+ years** of experience and lists employment from **July 2022 – Present**. The portfolio currently uses **5+ years** because that was the preference confirmed for this build. Please verify and reconcile the experience duration before publishing or sending the site to recruiters.
- The resume lists phone, email, location, LinkedIn, employer, and named insurance clients. Review what you want publicly visible. Obtain permission before publicly naming client organizations or describing client work.
- A GitHub URL was not provided, so no GitHub link is fabricated.
- The resume PDF is not bundled automatically. Copy your current approved resume into `public/Manas_Ranjan_Lenka_Resume.pdf` so the Download Resume button works.
- No contact form is included; the email CTA uses a `mailto:` link and the Copy Email button copies the address.
- Review all wording for accuracy, especially the tool list and the 5+ years claim.

## Personalization

Edit `lib/data.ts` to update profile details, skills, responsibilities, education, and project case studies. Update SEO metadata in `app/layout.tsx`.

## Deploy

Import the project into GitHub and deploy to Vercel. Set the project framework to Next.js. No environment variables are required for this static portfolio.
