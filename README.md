# vanessaiffih site

Plain HTML, CSS, and JavaScript. No build step.

```
index.html        Home: name, work, code, experience, about, contact
bucknell.html     Case study 01
mbta.html         Case study 02
change-one-big-thing.html  Case study 03
css/styles.css    All styles (colors and fonts are variables at the top)
js/main.js        Contents highlighting, phone menu, copy-email, image lightbox
assets/           Images, favicon, resume PDF
```

## Preview on your computer
Open `index.html` in a browser, or for a closer match to the live site run
`python3 -m http.server` in this folder and visit http://localhost:8000.

## Launch it

1. **Put the code on GitHub.** Create a free account, make a new public repository
   (for example `portfolio`), and upload everything in this folder.
2. **Turn on hosting.** In the repository go to Settings → Pages, set the source to
   "Deploy from a branch", choose `main` and `/ (root)`, and save. In a minute your
   site is live at `https://<username>.github.io/portfolio/`.
   (Netlify or Cloudflare Pages work too: drag the folder in or connect the repo.)
3. **Buy your domain** from a registrar such as Cloudflare, Porkbun, or Namecheap.
   `vanessaiffih.com` is the cleanest choice if it's available.
4. **Connect the domain.** In GitHub Pages settings, enter your domain under
   "Custom domain". At your registrar, add the DNS records GitHub lists in its
   "Managing a custom domain for your GitHub Pages site" guide (four A records for
   the bare domain, plus a CNAME for `www` pointing to `<username>.github.io`).
5. **Turn on HTTPS.** Once DNS has updated (minutes to a day), tick
   "Enforce HTTPS" in GitHub Pages settings.

## Updating
Edit a file, upload or commit it to GitHub, and the site redeploys on its own.
To swap your resume, replace `assets/Vanessa-Iffih-Resume.pdf` with a file of the same name.

## Fonts and logo
EB Garamond (bio, menu, titles and large text) and Archivo Narrow (text) are stored in
`assets/fonts/` with their open licenses, so the site doesn't depend on Google Fonts. The small
labels use Helvetica on Apple devices and Arial elsewhere. The logo is
`assets/img/logo-vi.webp` and the hand-lettered name is `assets/img/name-first.webp` and `assets/img/name-last.webp`; replace
either with a new file of the same name.

## Figma link on the Change One Big Thing case study
In `change-one-big-thing.html`, find `<figure class="figure">` just before the image
`cobt-laptop.webp` and change it to `<figure class="figure" data-link="YOUR-FIGMA-LINK">`.
A "view the prototype in Figma" link then appears when that image is enlarged.
