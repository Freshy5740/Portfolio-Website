# Engineering Portfolio

A living resume + CAD portfolio. **All content lives in `js/data.js`.** You shouldn't need to touch the HTML/CSS to add things.

## Add stuff
| To add… | Do this in `js/data.js` |
|---|---|
| A course | Copy a `{ code, name, credits, note }` line into the right term. New semester → copy a whole term block. |
| A CAD model | Export **STL** from SolidWorks/Onshape/Fusion → drop it in `assets/cad/` → copy a `cad` block and set `model`. Screenshots go in `assets/img/` (`image`). |
| A job, club, or team | Copy an `experience` block. Set `type` and list the soft `skills` it proves. |
| A milestone | Add to `journey.milestones`. |

Anything starting with `TODO` shows with a dashed gold outline until you replace it.

## Preview locally
3D models need a web server (double-clicking `index.html` won't load them):
```
python -m http.server 8000 --directory portfolio
```
then open http://localhost:8000.

## Resume
The **Print / save as resume** button (or Ctrl+P) renders a clean, light, one-column resume. Choose "Save as PDF".

## Put it online at alexpalmieri.org (Cloudflare Pages + GitHub)
1. Push this folder to a GitHub repo (this folder = repo root, `index.html` at the top).
2. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git** → authorize GitHub for just this repo.
3. Settings: production branch `main`, build command **blank** (or `exit 0`), build output directory `/`.
4. Project → **Custom domains** → add `alexpalmieri.org`, then add `www.alexpalmieri.org`. DNS records are created automatically because the domain is already on Cloudflare. Don't hand-make the CNAME first (causes a 522 error).
5. Optional: Rules → Redirect Rules → redirect `www` to the bare domain.

After that, every `git push` to `main` redeploys the site in about a minute.
