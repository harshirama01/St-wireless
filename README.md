# Saint Wireless website

Next.js (App Router) and TypeScript.

## Run it on your computer
1. Install Node.js 22 or newer from nodejs.org.
2. In this folder run `npm install`, then `npm run dev`.
3. Open http://localhost:3000

## Put it online
Push this folder to GitHub, then import the repository at vercel.com. No settings are needed to build it.
After you connect a domain, add `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`) in the
Vercel project's environment variables and redeploy, so shared links show the right picture.

## Change things
| What | Where |
|---|---|
| Phone, WhatsApp, email, address | `lib/site.ts`, `company` |
| Slider words and pictures | `lib/site.ts`, `slides` |
| Products | `lib/site.ts`, `products` |
| Projects | `lib/site.ts`, `projects` |
| Blog articles | `content/blog`, one `.md` file each |
| Colours and layout | `app/globals.css` (colours are the first line) |
| Pictures | `public/img`. Keep the same file name and the site picks it up |
| Turning radio | `public/spin`, 24 frames, `00.webp` to `23.webp` |
| Logo | `components/Header.tsx`, `Logo`, and `app/icon.svg` |

## Add a blog article
Copy any file in `content/blog` and rename it. The file name becomes the address, so
`choosing-an-antenna.md` appears at `/blog/choosing-an-antenna`. Change the settings between the two
`---` lines, then write the article underneath. `## ` starts a heading and `- ` starts a bullet.
`products` takes ids from `lib/site.ts` and shows those products beside the article.

The pictures are 3D illustrations, not photos of specific models. If you replace them all with real
photos, remove the "Pictures are illustrations" sentence in `components/Footer.tsx`.
