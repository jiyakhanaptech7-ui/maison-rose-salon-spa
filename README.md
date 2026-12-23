# Maison Rosé — Beauty Salon & Holistic Spa Website

A refined, luxury Beauty Salon & Spa static website designed in a cohesive **pink, white, and rose-gold** palette. Built with pure semantic HTML5, modern CSS3, and vanilla ES6 JavaScript so it works out of the box—locally by opening `index.html` or hosted directly on **GitHub Pages** with zero build steps required.

## Features

- **Pink, White & Rose-Gold Editorial Aesthetic**: Silk white & warm blush surfaces paired with brushed rose-gold gradients, glassmorphic navigation, and `Cormorant Garamond` + `Plus Jakarta Sans` typography.
- **Services & Curated Spa Packages**:
  - Category-filterable service menu (*Hair & Styling*, *Facial & Skin Spa*, *Nails & Lashes*, *Body & Wellness*).
  - Three curated spa packages (*The Petal Refresh*, *The Rose-Gold Sanctuary*, *The Royal Bridal Suite*) with itemized inclusions and savings badges.
  - One-click **Book This** / **Reserve** buttons that pre-select the treatment and specialist in the appointment form.
- **Interactive Appointment Booking**:
  - Real-time reservation summary sidebar displaying treatment, artisan, duration, date/time, and total.
  - Date quick-pick chips, interactive time-slot selector, client form validation, unique confirmation reference code (`MR-XXXX`), downloadable `.ics` calendar invite, and `localStorage` persistence under **My Bookings**.
- **Team Members Section**:
  - Four specialist profiles with experience badges, certifications, and direct **Book with [Artisan]** shortcuts.
- **Customer Reviews**:
  - Live aggregate rating score, category filter pills, and an interactive **Write a Review** modal with star-rating picker saved to `localStorage`.

## Project Structure

```text
├── index.html          # Semantic landing page & modals
├── css/
│   └── styles.css      # Pink, white & rose-gold design system
├── js/
│   ├── data.js         # Services, packages, team & initial reviews data
│   └── app.js          # Interactive filtering, booking engine, .ics export & reviews
├── assets/
│   └── images/         # Local salon & artisan imagery
├── .gitignore
└── README.md
```

## Uploading to GitHub & Hosting on GitHub Pages

1. **Create a new repository** on GitHub (e.g., `maison-rose-salon-spa`).
2. Open a terminal in this project folder and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Maison Rose Beauty Salon & Spa website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. To publish live for free:
   - Go to your GitHub repository **Settings → Pages**.
   - Under **Build and deployment**, set **Source** to `Deploy from a branch`.
   - Select branch `main` and folder `/ (root)`, then click **Save**.
   - Your website will be live at `https://<your-username>.github.io/<your-repo>/` within 1–2 minutes!
