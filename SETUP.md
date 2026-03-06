# Setup Instructions

## Environment Variables

Create a `.env.local` file in the root directory with:

```
NEXT_PUBLIC_GHL_WEBHOOK_URL=https://your-ghl-webhook-url-here
```

Replace `https://your-ghl-webhook-url-here` with your actual GoHighLevel webhook URL.

## Required Images

Place the following images in `/public/images/`:

1. `lawn-clean.jpg` - Freshly mowed green lawn
2. `pine-straw.jpg` - Backyard with pine straw laid around trees/shrubs  
3. `landscaping-install.jpg` - Front yard bed install with dark mulch, shrubs, ornamental grasses

These images are referenced in the code and should be provided by the client.

## First Run

1. Install dependencies: `npm install`
2. Add your GHL webhook URL to `.env.local`
3. Add client images to `/public/images/`
4. Run development server: `npm run dev`
5. Visit http://localhost:3000

## Deployment to Vercel

1. Push code to GitHub
2. Import repository in Vercel
3. Add `NEXT_PUBLIC_GHL_WEBHOOK_URL` environment variable in Vercel project settings
4. Deploy

The site will build and deploy automatically.
