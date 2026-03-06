# Sweaty Man Lawn Care Website

Professional website for Sweaty Man Lawn Care, a local lawn care and landscaping company serving the greater Atlanta area.

## Features

- **Responsive Design**: Fully responsive across all devices
- **Lead Form Integration**: GHL webhook integration for lead capture
- **Service Pages**: Detailed information about all services
- **Service Area**: Interactive map and city listings
- **Contact Page**: Multiple ways to get in touch
- **Click-to-Call**: All phone numbers are clickable on mobile devices

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

3. Add your GHL webhook URL to `.env.local`:
```
NEXT_PUBLIC_GHL_WEBHOOK_URL=https://your-ghl-webhook-url-here
```

4. Add client images to `/public/images/`:
   - `lawn-clean.jpg` - Freshly mowed green lawn
   - `pine-straw.jpg` - Backyard with pine straw laid around trees/shrubs
   - `landscaping-install.jpg` - Front yard bed install with dark mulch, shrubs, ornamental grasses

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## Deployment

This project is configured for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add the `NEXT_PUBLIC_GHL_WEBHOOK_URL` environment variable in Vercel settings
4. Deploy

## Pages

- **Homepage** (`/`) - Hero section, services preview, photo gallery, and CTA
- **Services** (`/services`) - Detailed service descriptions
- **About** (`/about`) - Company story and credentials
- **Service Area** (`/service-area`) - Map and city listings
- **Contact** (`/contact`) - Lead form and contact information

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Next.js App Router

## Business Information

- **Phone**: (404) 437-9417
- **Address**: 750 Six Flags Rd LOT 318, Austell, GA 30168
- **Service Area**: Austell, Mableton, Marietta, Smyrna, Douglasville, and greater Atlanta
- **Rating**: 4.5 stars / 57 Google Reviews
- **Years in Business**: 5+
