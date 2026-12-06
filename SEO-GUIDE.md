# SEO + Google setup guide — Nexire Technologies

Site: https://nexire-technologies.onrender.com/

## What is already done in the code
- Title, meta description (160 chars), meta keywords, robots/googlebot tags
- Canonical URL, hreflang (en-IN), geo tags for Pondicherry
- Open Graph + Twitter cards (WhatsApp / LinkedIn previews)
- JSON-LD: ProfessionalService/LocalBusiness (with price packages), WebSite, FAQPage (11 questions)
- sitemap.xml (with images), robots.txt, web manifest, favicons
- Extra FAQs and a "service areas" line targeting Pondicherry, Chennai, etc.
- Render headers: caching, HSTS, security headers

## Step 1 — Verify in Google Search Console (10 minutes)
1. Go to https://search.google.com/search-console and sign in with nexiretechnologies@gmail.com.
2. Add property -> **URL prefix** -> `https://nexire-technologies.onrender.com/`
3. Choose **HTML tag**, copy the `content="..."` value.
4. In `index.html` find `PASTE_YOUR_GOOGLE_CODE_HERE`, paste the code, and remove the `<!--` `-->` around that meta tag.
5. Commit + push, wait for Render to deploy, then click **Verify**.
6. Sitemaps -> add `sitemap.xml` -> Submit.
7. URL Inspection -> paste the home URL -> **Request indexing**.

## Step 2 — Bing (also feeds DuckDuckGo/Yahoo)
Bing Webmaster Tools -> Import from Google Search Console (one click).

## Step 3 — Google Business Profile (biggest local boost)
Create a profile at https://business.google.com :
- Name: Nexire Technologies | Category: Website designer / Software company
- Service-area business: Pondicherry, Chennai, Tamil Nadu
- Website: your URL | Phone +91 82483 91050
- Add logo, photos, services, and ask each happy client for a review.
Keep name, phone and address identical everywhere (NAP consistency).

## Step 4 — Get a custom domain (strongly recommended)
`onrender.com` is a shared subdomain; Google trusts a dedicated domain more and
you keep your rankings if you ever change host. Buy e.g. `nexiretechnologies.in`
(~₹600/yr), add it in Render -> Settings -> Custom Domains, then replace
`nexire-technologies.onrender.com` with the new domain in: index.html,
privacy.html, sitemap.xml, robots.txt, and add a 301 redirect from the old URL.

## Step 5 — Backlinks and mentions (ranking depends on this most)
- Link to your site from LinkedIn, Instagram bio, GitHub profile, WhatsApp Business.
- Ask each client (MRP, Lionwolf, Sathya Dental, Prime Fitness, Weekend Coffee) to add
  "Website by Nexire Technologies" in their footer linking to your site.
- List on Justdial, Sulekha, Clutch, GoodFirms, IndiaMART, Fiverr/Upwork profiles.
- Post project write-ups on LinkedIn/Medium/Dev.to linking back.

## Step 6 — Content that ranks
Add one new page every 2-3 weeks, e.g.:
- "Website development cost in Pondicherry"
- "Website for gym / clinic / cafe in Pondicherry"
- "How to build an e-commerce store for a small business"
Each new page: its own title, description, canonical, and an entry in sitemap.xml.

## Honest expectations
Nobody can guarantee a #1 Google position. A new site usually needs 1-3 months to
be indexed and ranked, and broad terms like "web developer" are very competitive.
Realistic targets: "Nexire Technologies" (brand) first, then
"website developer Pondicherry", "app developer Pondicherry".

## Still to fill in (placeholders)
- Google verification code (Step 1)
- `FORM_ACCESS_KEY` in script.js (Web3Forms) so the enquiry form emails you
- `BOOKING_URL` in script.js (optional)
- Confirm opening hours in the JSON-LD
- Test pages: https://search.google.com/test/rich-results and https://pagespeed.web.dev/
