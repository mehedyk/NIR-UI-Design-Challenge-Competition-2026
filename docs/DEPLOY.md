# Put it online

## GitHub Pages

1. Create an empty public repository on GitHub, for example `follow-the-river`.
2. In this folder, run:

```bash
git init -b main
git add .
git commit -m "Follow the River: tourism board redesign concept"
git remote add origin https://github.com/YOUR-NAME/follow-the-river.git
git push -u origin main
```

3. On GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. If the first run failed because Pages was off, choose **Re-run all jobs**.
5. Your site address appears in the finished run. Add it to the README.

## Vercel

Import the repository, choose **Other** as the framework, leave the build command empty and deploy.

## Netlify

Drag this folder onto the Netlify deploy page. There is no build command.

## Before you share it

- Keep the "design concept" notes. They tell visitors this is not the official site.
- Complete the two photo credits marked in `CREDITS.md`.
