# Flexible Web Development Services – Website

React front end + Node.js/Express backend + SQLite database.

## Run in VS Code
1. Install Node.js 20 or newer.
2. Open this folder in VS Code, then in the terminal:

    npm install
    npm run dev

3. Open http://localhost:5173

## Admin dashboard
Open `/admin` (link in the footer). Copy `.env.example` to `.env` and set `ADMIN_PASSWORD` (a long, unique password) and `SESSION_SECRET` (any long random text). If `ADMIN_PASSWORD` is empty, a temporary password is printed in the terminal each time the server starts.

## Contact form
Messages are validated in the browser and on the server, then saved to `data/inquiries.db`. View, mark read or delete them in `/admin`. For email alerts, set `MAIL_USER` and a Gmail App Password in `MAIL_PASS`.

## Live hosting
Needs a Node.js host (not static-only hosting). Run `npm install`, `npm run build`, then `NODE_ENV=production npm start` behind HTTPS. Keep the `data` folder on persistent storage and back it up.

## Editing content
Company details, services and taglines are in `src/data.js`.

## Show it to someone without the backend (free, no server)
`npm run build:static` creates the folder `dist-static/` with only the front-end (no server, no admin, no database).
Upload that folder to Netlify Drop (app.netlify.com/drop), Vercel, Cloudflare Pages or GitHub Pages to get a public link. The static build uses relative paths and `#/page` addresses, so it works in any sub-folder, including `username.github.io/repo-name/`.
In this version the forms open WhatsApp (or your email app) with the visitor's details ready to send, and the site asks search engines not to index it.
For the final launch with a database and admin dashboard, use the normal Node.js hosting steps above.

## GitHub Pages
Easiest: put only the contents of the built `dist-static` folder in a new public repository, then Settings > Pages > Deploy from a branch > main / (root).
Auto-deploy: `.github/workflows/pages.yml` builds and publishes the static site on every push to `main` (Settings > Pages > Source: GitHub Actions). Note that this uploads the whole source code, including the `server` folder, to the repository.
