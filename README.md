# Next.js + Prismic CMS + Tailwind CSS Mini Project

A starter project demonstrating integration between Next.js, Prismic CMS, and Tailwind CSS.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Prismic CMS** - Headless content management system

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Prismic

1. Create a free account at [prismic.io](https://prismic.io)
2. Create a new repository
3. Copy your repository name (from the URL: `https://your-repo-name.prismic.io`)
4. Update `.env.local` with your repository name:

```env
NEXT_PUBLIC_PRISMIC_ENVIRONMENT=your-repo-name
```

### 3. Create Content in Prismic

1. In your Prismic dashboard, go to **Custom Types**
2. Create a new **Repeatable Type** called `page`
3. Add a **UID** field (this is required for the demo)
4. Save the Custom Type
5. Go to **Documents** and create a new `page` document
6. Set the UID to `home`
7. Publish the document

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app. Once Prismic is configured, you'll see the connection status and your content data.

## Project Structure

```
prismic-nextjs-app/
├── app/
│   ├── page.tsx          # Main page with Prismic integration
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── prismicio.ts          # Prismic client configuration
├── .env.local            # Environment variables
└── tailwind.config.ts    # Tailwind configuration
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prismic Documentation](https://prismic.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Make sure to add your `NEXT_PUBLIC_PRISMIC_ENVIRONMENT` environment variable in the Vercel project settings.
