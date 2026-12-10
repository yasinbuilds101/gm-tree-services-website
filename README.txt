GM TREE SERVICES - NEW WEBSITE
==============================

A complete, ready-to-deploy static website for GM Tree Services
(professional tree surgeons, West & South Yorkshire, UK).

WHAT'S IN THIS FOLDER
---------------------
index.html        Homepage (hero, services, work gallery, about, reviews, contact)
services.html     Full detail on all six services
contact.html      Contact details + quote request form
404.html          Friendly not-found page
css/main.css      All styling (design system + self-hosted font rules)
js/main.js        Navigation, scroll reveals, quote-form mailto composer
fonts/            Self-hosted webfonts: Technor (display) + Switzer (text)
images/           Optimised photographs from the company's real work,
                  the original logo (logo.png, unchanged), favicon, and
                  a derived white logo used in the footer on the dark background.
robots.txt        Crawl rules
sitemap.xml       Sitemap (update the URLs if your domain differs)
.htaccess         Apache/cPanel-friendly compression, caching, 404 mapping
README.txt        This file

DEPLOYING
---------
The site is plain HTML/CSS/JS - no build step, no database, no server-side
code. All links and asset paths are RELATIVE, so it works at the domain
root or in a subfolder.

cPanel / any Apache host:
  1. Zip the contents of this folder (not the folder itself).
  2. cPanel > File Manager > public_html > Upload > extract.
  3. Visit your domain. Done.

GitHub Pages:
  1. Create a repository, commit these files.
  2. Settings > Pages > Deploy from branch > main > root.
  3. If the site is served from a project path (username.github.io/repo),
     relative paths keep everything working automatically.

Netlify / Cloudflare Pages:
  1. Drag this folder onto the deploy drop zone, or connect the repo.
  2. No build command, publish directory is the folder itself.

CONNECTING YOUR DOMAIN (gmtreeservices.uk)
------------------------------------------
- cPanel: point the domain's A record at your host, or host the domain
  on the same cPanel account and upload to public_html.
- Netlify / Cloudflare: add a custom domain in the dashboard and follow
  the DNS instructions it gives you.
- Update sitemap.xml and the <link rel="canonical"> URLs in the three
  HTML files only if you deploy under a different domain.

NOTES
-----
- The quote form on contact.html opens the visitor's email app with
  everything filled in, addressed to inquiries@gmtreeservices.uk —
  no server or API key needed. If you later want a backend form
  (Formspree, Netlify Forms, cPanel mail script), replace the submit
  handler in js/main.js.
- Business details used across the site (phone 07445 559 879,
  inquiries@gmtreeservices.uk, 117 Jackroyd Lane, Huddersfield HD4 6RE,
  hours Mon–Sun 07:00–19:00, 24/7 emergency call-out) were carried over
  from the company's existing website.
- Fonts are self-hosted under the SIL Open Font License (Technor and
  Switzer, both by Indian Type Foundry via Fontshare) - no external
  requests, no Google Fonts dependency.
