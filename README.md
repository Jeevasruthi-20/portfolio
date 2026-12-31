# Jeevasruthi S — Personal Portfolio

Personal developer and data analytics portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Sections

- **Hero** — Editorial intro, resume download, projects link, quick stats, and social links (GitHub, LinkedIn, LeetCode, Email)
- **About** — Concise overview, education & internship snapshot, and areas of interest
- **Skills** — Languages, Frontend, Backend, Database, Analytics, and Tools
- **Projects** — Interactive project cards with detail modals, source code, and live demo links
- **Experience** — Wheeltrix Data Science & Analytics Internship with certificate link
- **Education** — Academic timeline
- **Certifications** — Oracle Java SE 17 Developer, Cisco Data Analytics Essentials (badge + certificate preview), and Wipro TalentNext Data Science with Python (certificate preview)
- **Achievements** — Paper presentations and awards
- **GitHub Stats** — Live stats, top languages, and contribution streak
- **Contact** — Contact cards and EmailJS contact form

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Environment Variables (Optional — Contact Form)

Configure these in Vercel (**Settings → Environment Variables**) or a local `.env` file to enable EmailJS submissions:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
