# Creative Zone salon website

React 19, Vite, TypeScript, Tailwind CSS v4, Motion and React Router.

## Run

```sh
npm install
npm run dev -- --host 0.0.0.0
npm run build
```

## Owner review required before launch

- Swap the salon photos in `public/photos/` for original-resolution files when available. `src/data/content.ts` holds gallery entries, captions and credits.
- Confirm the service enquiry list in `src/data/content.ts`, actual pricing and opening days/hours. All services currently carry an explicit unconfirmed notice. The listed 10:30 PM closing time is unverified.
- Confirm the map pin. Coordinates come from a matching third-party directory listing, not owner confirmation. Edit `src/data/config.ts`.
- Confirm the supplied 4.9 / 728 Google review summary; it may change. Add verified review excerpts only with permission and accurate sourcing.
- Supply verified Google review and Instagram URLs in `src/data/config.ts`; links are hidden until supplied.
- Supply a production domain in `src/data/config.ts`; canonical links will then appear. Create a sitemap with absolute production URLs and add its URL to `public/robots.txt` once the domain is known. A valid sitemap cannot be created without a real domain.
- Review the draft privacy policy and hosting configuration. Set up SPA route fallback on the chosen host (`public/_redirects` works on Netlify; Vercel needs a rewrite configuration).
- Confirm phone/WhatsApp number and test sending an actual message on the owner's device. Appointment requests are not confirmed bookings.

Salon photos in `public/photos/` were supplied by the owner as screenshots and cropped only (no AI retouching). Before launch, confirm publishing rights (several carry Google Maps attribution), get client consent for identifiable faces, and replace with original-resolution files using the same names.
