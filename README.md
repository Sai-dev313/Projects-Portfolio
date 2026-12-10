# Projects Portfolio

A personal project showcase for Sainath Radharapu built with **React** and **Vite** — a "playground"-style grid of shipped work, each project with its own detail page, plus an embedded Instagram Reels portfolio.

## Projects

- **Builder Map** — interactive 3D globe and drill-down map for the Embarko Student Challenge (`#DeployWithEmbarko`)
- **Maha Furnitures** — production site for a custom furniture brand (catalog, booking, showroom finder)
- **SolarCredit** — blockchain-backed marketplace turning surplus rooftop solar generation into tradable credits
- **Ammamma Inti Vantalu** — custom Shopify storefront for a homemade Telugu food brand
- **Video Editor** — embedded Instagram Reels portfolio featuring 6 Best Picks and 18 total edited reels

## Structure

Built with React 19, React Router 7, and Vite 6.

```
index.html                  Vite HTML entry
vercel.json                 SPA rewrite rules for client-side routes on Vercel
public/assets/              project screenshots and avatar image
src/
  main.jsx                  React entry point and global stylesheet import
  App.jsx                   client-side router and scroll management
  styles/style.css          shared styling
  data/
    profile.js              author info and social/contact links
    projects.js             project cards and detail-page content
    reels.js                Instagram Reels dataset
  components/
    Navbar.jsx              shared top navigation
    Footer.jsx              shared footer
    SocialRow.jsx           LinkedIn & Instagram icon links
    Carousel.jsx            auto-rotating screenshot carousel
    TiltAvatar.jsx          cursor-reactive 3D avatar tilt
    ReelsGrid.jsx           Instagram Reels embeds & 9:16 / 16:9 grouping
  pages/
    HomePage.jsx            home page with hero and project playground grid
    ProjectDetailPage.jsx   per-project detail view (/projects/:slug)
    VideoEditorPage.jsx     All Reels (/video-editor/) & Best Picks (/video-editor/best-picks/)
```

## Running locally

```bash
npm install
npm run dev
```

## Building for production

```bash
npm run build
npm run preview
```

## Deploying

Configured for Vercel via `vercel.json` SPA rewrites (`vite build` outputs to `dist/`).

## Author

**Sainath Radharapu**
[LinkedIn](https://www.linkedin.com/in/sainath-radharapu-a540882b7/) · [Instagram](https://www.instagram.com/s_parker.03/) · [GitHub](https://github.com/Sai-dev313)
