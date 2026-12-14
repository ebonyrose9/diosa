# diosa.

A one-page sign-up site: "sign up for updates from dio______sa". Plain HTML, CSS and a little JavaScript, with no build step.

## Files

- `index.html`: the page
- `styles.css`: layout and type (Amiri serif, 14px, minimal)
- `main.js`: sends the sign-up form without leaving the page
- `assets/diosa-logo-black.svg`: the logo
- `assets/hero.jpg`: **add your hero photo here** (until then a grey box shows)
- `archive/readymag/`: the old Readymag photo-blog export, kept for reference

## To finish

1. **Hero photo:** save a photo as `assets/hero.jpg` (about 2400px wide, under 500 KB).
2. **Collect emails:** make a free form at [formspree.io](https://formspree.io), then replace `YOUR_FORM_ID` in `index.html` with your form id. Sign-ups then arrive in your Formspree inbox, and you can export them as a CSV. To use Klaviyo or Mailchimp instead, swap the form's `action` for their embed URL.
3. **Contact:** replace `YOUR_EMAIL` in `index.html`.

## Put it online (GitHub Pages)

Repo **Settings → Pages → Build and deployment**: Source **Deploy from a branch**, Branch **main**, folder **/ (root)**. The site goes live at `https://ebonyrose9.github.io/diosa/`. To use your own domain, add it under **Custom domain** on the same page.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and go to http://localhost:8000.
