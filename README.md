# Oxecto

Responsive Local SEO and Google Ads homepage using the supplied Oxecto logo and artwork. Built with semantic HTML, CSS, and JavaScript, bundled by Vite. Fonts are self-hosted through Fontsource.

## Development

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Build with `npm run build`. Serve the production build with `npm run preview`. Deploy the generated `dist` directory to a static host.

## Content and design

- `index.html` contains the page copy, sections, metadata, and labelled form.
- `src/style.css` defines colour, typography, spacing, responsive layouts, and reduced-motion behaviour.
- `src/main.js` handles navigation, service selection, validation, and the enquiry brief.
- `public/images` contains optimised WebP versions of the supplied artwork.

The default site uses general service copy. It includes capability and measurement sections without fabricated results or testimonials. Add verified case studies with their source and timeframe when available. Confirm business details, service areas, contact information, and legal copy before launch.

## Enquiry behaviour

By default the form validates input and downloads a text brief. It does not submit, persist, or transmit visitor details. The page explains this behaviour.

To connect a real enquiry service, set `VITE_ENQUIRY_ENDPOINT` in `.env.local` to an HTTPS endpoint you control, then rebuild. Vite variables are public, so never put a secret in this value. The endpoint must accept JSON POST requests and support CORS for the site origin. The JSON fields are `name`, `business`, `email`, `area`, `service`, `website`, and `goals`. A successful 2xx response confirms receipt. The server must validate input, handle abuse protection, and deliver or store the enquiry before returning success. Update privacy and consent text to match the actual provider and jurisdiction. Test success, failure, and timeout states against the live service.

## Launch configuration

Canonical and Open Graph URLs target the GitHub Pages address. Update them and the Vite base if the site moves to a custom domain. Add real phone, email, booking, social, privacy, and terms links when provided. Structured business data requires verified business details. Analytics are currently unconfigured. Once connected, record actual form success or booking confirmation, and test events end to end.

Check layout at 1440, 1024, 768, 390, and 360 pixels. Verify mobile menu, Escape handling, keyboard focus, FAQs, service selection, invalid inputs, and brief downloads.

## GitHub Pages

The site is configured for https://the-rohan.github.io/oxecto/. Vite uses `/oxecto/` as its base path, including for local development and preview.

The deployment workflow builds and publishes `dist` when `main` changes or when run manually. In repository Settings → Pages, select GitHub Actions as the build source. The workflow uses the built-in GitHub token with Pages and deployment permissions.
