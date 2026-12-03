# MOSESLONDON ORGANISATION

Premium multi-industry corporate landing page built with Next.js, React and TypeScript.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. Extract this project ZIP.
3. Open the extracted `moseslondon-organisation` folder in VS Code.
4. Open the terminal in that folder and run:

```bash
npm install
npm run dev
```

5. Open http://localhost:3000 in your browser.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected framework as **Next.js**.
5. Click **Deploy**. No environment variables are required for the landing page.

## Customising business links and contact details

Open `app/page.tsx` and find the `businesses` array. Replace each `website: ""` with the real official website URL when available. The preview automatically changes from “Official Website Coming Soon” to a working external link.

The contact form currently validates input and displays a clear demo notice. It does not send or store messages. Connect a real form service or API route before using it for live enquiries.

## Images

The page currently uses remote Unsplash image URLs as visual assets. For a production launch, download appropriately licensed images into `public/images` and update the image paths in `app/page.tsx`. This avoids depending on a third-party image host.
