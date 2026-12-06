# Genny & Tommyboy | #GT2026 - Wedding Invitation Website

Live address (once published): https://gocportfolio.github.io/gt2026/

## 1. File map
- `index.html` - page structure and link-preview tags (4 absolute URLs, see section 6)
- `styles.css` - design. Colours are variables at the very top (`:root`)
- `script.js` - **CONFIG at the top holds every name, date, venue, story line, phone number, bank detail, FAQ and vendor.** Edit only CONFIG.
- `google-apps-script.gs` - the RSVP + QR check-in script for your Google Sheet
- `assets/` - photos (`hero-1..4`, `g01..g11` + `-sm` thumbnails, `envelope-card`), flowers, `music.mp3`, `og-image-2.jpg`, icons

## 2. Placeholders still to fill (all in CONFIG in `script.js`, marked `TODO`)
1. `event.city` (shows under the date in the hero)
2. `venues` - ceremony and reception: name, address, and `mapQuery` (paste the address exactly as Google Maps shows it). Until filled, the cards say "Venue details coming soon" and the map buttons are hidden.
3. `contact.callNumber` and `contact.whatsappNumber` (international format, no +, e.g. 2348030000000) - the "RSVP on WhatsApp", "Call to RSVP" buttons and the FAQ contact item appear once filled.
4. `gifts` - bank, account number, account name. The bank card appears once the account number is filled.
5. `story` (3 moments + closing line) and `toast` - currently warm, generic wording. Replace with the couple's own words.
6. `couple.seal` (G&T), `couple.tagline`, `colours` (Colours of the Day), `event.durationHours` - assumed, please confirm.
7. FAQ parking and accommodation answers; optional `father` (Father of the Day) and extra `vendors`.
8. Staff PIN in `google-apps-script.gs` (`STAFF_PIN`).

To edit the `noscript` text (shown only if JavaScript is off), edit the bottom of `index.html`.

## 3. Photos
Hero slider: `hero-1.webp` to `hero-4.webp`. Gallery: `g01.webp` etc. (full, about 1100px wide) plus `g01-sm.webp` (thumbnail, 560px). The envelope photo is `envelope-card.webp` (6:7 crop). To swap a photo, save a WebP with the same name, or change the file name and size in CONFIG `gallery`.

## 4. RSVP + unique QR entry pass (Google Sheet)
1. Create a Google Sheet. **Extensions > Apps Script**.
2. Delete everything there, paste all of `google-apps-script.gs`. Change `STAFF_PIN`. Save.
3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy and allow permissions.
4. Copy the Web App URL (ends in `/exec`) into `CONFIG.rsvp.endpoint` in `script.js`.
5. Open the site, submit a real RSVP, and check a new row appears in the **RSVPs** tab.
6. **After any change to the script:** Deploy > Manage deployments > pencil icon > Version: **New version** > Deploy. (Do not create a "New deployment" - that changes the link.)

**How the QR pass works.** When a guest accepts, the site creates a unique code (like `GT-K7M2XQ9PAB`), saves it in the Sheet's *Code* column, and shows a QR code they can save as an image. The QR opens your Web App link with `?c=CODE`. On the day, door staff scan it with an ordinary phone camera. The page shows **VALID** (name and number of guests), **ALREADY CHECKED IN**, **NOT FOUND** or **DECLINED**. Staff type the PIN and tap **Check in**, which fills the *Checked In* and *Checked In At* columns. You can also search the Code column in the Sheet. A guest who replies twice gets two codes; delete the older row if needed.

## 5. Music
`assets/music.mp3` was made from the file you supplied (mono, 48 kbps, about 1.5MB, loops). Make sure you have the right to use that song publicly. To replace it, keep the name `music.mp3`, or compress another with:
`ffmpeg -i song.m4a -vn -ac 1 -ar 32000 -b:a 48k assets/music.mp3`

## 6. Link preview (WhatsApp, Facebook, Twitter)
The preview image is `assets/og-image-2.jpg` and the text is "You are invited to celebrate our union in marriage." The 4 absolute addresses to change if your address changes: `og:url`, `og:image`, `twitter:image` and `canonical` in `index.html` (also `site.url` in CONFIG). To refresh a cached preview: rename the image (e.g. `og-image-3.jpg`, and update both tags), or share the link as `...?v=2`, then use the Facebook Sharing Debugger and press "Scrape Again".

## 7. Free hosting
- **GitHub Pages:** upload everything to the `gt2026` repository (main branch). Settings > Pages > Deploy from branch > main / root.
- **Netlify:** drag the `wedding-site` folder onto app.netlify.com/drop.
- **Vercel:** import the repository, framework "Other", no build command.

Custom domain: at your domain provider add four `A` records (GitHub: 185.199.108.153, .109.153, .110.153, .111.153) and a `CNAME` for `www` pointing to `gocportfolio.github.io`; set the domain in Pages settings. Then update the 4 URLs in section 6.

## 8. Personalised guest links
Add `?guest=Name` to the link: `https://gocportfolio.github.io/gt2026/?guest=Ada%20Obi` (spaces as `%20`, `&` as `%26`). The envelope and card greet "Dear Ada Obi" and the RSVP name is pre-filled. `?nointro` skips the envelope (for testing).
