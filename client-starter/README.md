# Northmark Studios - Client Starter Kit

This is a rapid-start boilerplate for building modern, responsive business websites.

## Features
- **Vite + React**: Fast development and optimized builds.
- **Tailwind CSS**: Utility-first styling for quick customization.
- **Templates**: Includes both Single-page (Brochure) and Multi-page layouts.
- **Components**: Pre-built sections (Hero, About, Services, Gallery, Contact).
- **SEO Ready**: Comprehensive meta tags, OG tags, and Twitter cards pre-configured in `index.html`.
- **Search Discovery**: Includes `robots.txt` and `sitemap.xml` placeholders.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Customization

### 1. Business Info & SEO
Update `index.html` with the client's specific information:
- `<title>`
- `<meta name="description">`
- `<meta name="keywords">`
- Open Graph (OG) tags for social media.
- Google Analytics ID in the commented-out script.

### 2. Search Discovery
- Update the domain in `public/robots.txt`.
- Update the domain and URLs in `public/sitemap.xml`.

### 3. Single-page vs Multi-page
The `App.jsx` includes a switcher for demonstration. For a specific client:
- Remove the switcher in `App.jsx`.
- Import only the desired template (`SinglePage` or `MultiPage`).

### 4. Brand Colors
Update `tailwind.config.js` to match the client's brand:
```javascript
theme: {
  extend: {
    colors: {
      primary: "#your-color",
      secondary: "#your-accent",
    }
  },
},
```

### 5. Components
All sections are located in `src/components`. Each component uses Tailwind classes and can be easily modified.
