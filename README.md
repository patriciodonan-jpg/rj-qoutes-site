# R.J QUOTES website

Static site, no build step. Three files do all the work:

- `index.html` the page
- `style.css` the pink, black and white design
- `script.js` the animations, quote deck, wall and saved quotes

## Edit it

- Quotes: open `script.js` and change the lists near the top (`POSTED` for your real posts, `IDEAS` for the new lines).
- TikTok link: `TIKTOK_URL` at the top of `script.js`.

## Try it on your computer

```bash
cd rj-quotes-site
npx serve .
```

Open the address it prints (usually http://localhost:3000).

## Deploy with Vercel (permanent link)

Option A, command line:

```bash
npm i -g vercel
cd rj-quotes-site
vercel          # first run: log in, accept the defaults, it gives you a preview link
vercel --prod   # gives you the real public link
```

Option B, dashboard: push this folder to a GitHub repo, then on vercel.com choose Add New, Project, import the repo and press Deploy. Leave the framework as "Other" and the build command empty.

## Share it with ngrok (temporary link)

In one terminal keep the site running:

```bash
cd rj-quotes-site
npx serve . -l 3000
```

In a second terminal:

```bash
ngrok http 3000
```

ngrok prints a public https link. It stops working when you close the terminal.

## Follower quote form (Supabase)

- The form is the "Add your own" section near the bottom of `index.html`.
- `api/submit.js` saves each quote to the Supabase table `submissions`.
- `/admin` (the file `admin.html`) is your password-protected page for reading and downloading the quotes as a CSV file.
- `supabase-setup.sql` creates the table. Run it once in Supabase, SQL Editor.
- Vercel settings used: `SUPABASE_URL` (or `NEXT_PUBLIC_SUPABASE_URL`), `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_PASSWORD`. Changing a setting needs a redeploy.
