// Vanessa Iffih — site behavior. No libraries needed.

document.addEventListener("DOMContentLoaded", () => {
  // Contents toggle on small screens
  const toggle = document.querySelector(".toc-toggle");
  const toc = document.querySelector(".toc");
  if (toggle && toc) {
    toggle.addEventListener("click", () => {
      const open = toc.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close contents" : "Contents";
    });
    toc.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        toc.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Contents";
      })
    );
  }

  // Highlight the contents entry and top-nav item for what's on screen
  const links = [...document.querySelectorAll('.toc li a[href*="#"], .topnav a[href*="#"]')]
    .filter((a) => {
      const url = new URL(a.href, location.href);
      return url.pathname === location.pathname && url.hash.length > 1;
    });
  const byId = new Map();
  links.forEach((a) => {
    const id = decodeURIComponent(new URL(a.href).hash.slice(1));
    const el = document.getElementById(id);
    if (!el) return;
    if (!byId.has(id)) byId.set(id, { el, links: [] });
    byId.get(id).links.push(a);
  });

  if (byId.size) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = Math.min(window.innerHeight * 0.3, 260);
      let best = null;
      byId.forEach(({ el }, id) => {
        const r = el.getBoundingClientRect();
        // The entry crossing the reading line; if nested, the innermost one
        if (r.top <= line && r.bottom > line && (!best || r.top > best.top)) best = { el, top: r.top };
      });
      links.forEach((a) => a.classList.remove("is-active"));
      if (!best) return;
      byId.forEach(({ el, links: ls }) => {
        if (el === best.el || el.contains(best.el)) ls.forEach((a) => a.classList.add("is-active"));
      });
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // Copy email address
  const copyBtn = document.querySelector("[data-copy-email]");
  const status = document.querySelector(".copy-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-copy-email");
      try {
        await navigator.clipboard.writeText(email);
        if (status) status.textContent = "Email copied to your clipboard.";
      } catch {
        if (status) status.textContent = "Copy didn’t work here. The address is " + email + ".";
      }
    });
  }

  // Lightbox for case study images
  const dialog = document.querySelector(".lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    const img = dialog.querySelector("img");
    const caption = dialog.querySelector(".lightbox-caption");
    document.querySelectorAll(".figure button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const source = btn.querySelector("img");
        img.src = source.currentSrc || source.src;
        img.alt = source.alt;
        caption.textContent = btn.closest("figure").querySelector("figcaption")?.textContent || "";
        const link = dialog.querySelector(".lightbox-link");
        const href = btn.closest("figure").dataset.link;
        if (link) { link.hidden = !href; if (href) link.href = href; }
        dialog.showModal();
      });
    });
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  }

  // Hand-lettered name: fill the first screen, and arrange the first and
  // last name for the space. The last name moves along a path (worked
  // out from the drawings) on which the strokes never touch: beside the
  // first name on a laptop, lower as the screen narrows, stacked on a phone.
  const art = document.querySelector(".name-art");
  const hero = art && art.closest(".name-hero");
  if (art && hero) {
    const [fw, fh] = art.dataset.first.split(",").map(Number);
    const [lw, lh] = art.dataset.last.split(",").map(Number);
    const raw = JSON.parse(art.dataset.path);
    const first = art.querySelector(".name-first");
    const last = art.querySelector(".name-last");
    // Fill in points between the drawn ones so the movement is smooth
    const path = [];
    for (let i = 0; i < raw.length - 1; i++) {
      for (let k = 0; k < 8; k++) {
        const u = k / 8;
        path.push([raw[i][0] + (raw[i + 1][0] - raw[i][0]) * u, raw[i][1] + (raw[i + 1][1] - raw[i][1]) * u]);
      }
    }
    path.push(raw[raw.length - 1]);
    const sideBySide = raw[0][0] + lw; // width of the drawn arrangement
    let lastWidth = 0;

    const place = (force) => {
      if (!hero.offsetParent) return; // hidden
      const width = hero.clientWidth;
      if (!force && width === lastWidth) return;
      lastWidth = width;
      const top = hero.getBoundingClientRect().top + window.scrollY;
      const h = Math.max(256, window.innerHeight - top);
      hero.style.height = h + "px";

      const room = { w: width, h: h * 0.84 };
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const sMax = (40 * rem) / sideBySide; // never larger than side by side in the full column
      let best = 0, pick = 0;
      const fits = path.map(([dx, dy]) => {
        const W = Math.max(fw, dx + lw), H = Math.max(fh, dy + lh);
        return Math.min(room.w / W, room.h / H, sMax);
      });
      fits.forEach((s) => { if (s > best) best = s; });
      pick = fits.findIndex((s) => s >= best * 0.995);
      const [dx, dy] = path[pick];
      const s = fits[pick];
      const W = Math.max(fw, dx + lw), H = Math.max(fh, dy + lh);
      art.style.aspectRatio = "auto";
      art.style.width = W * s + "px";
      art.style.height = H * s + "px";
      const pos = (el, st) => Object.assign(el.style, st);
      pos(first, { left: "0px", top: "0px", width: fw * s + "px" });
      pos(last, { left: dx * s + "px", top: dy * s + "px", width: lw * s + "px" });
      if (!art.classList.contains("is-placed")) requestAnimationFrame(() => art.classList.add("is-placed"));
    };

    place(true);
    window.addEventListener("resize", () => place(false));
    if ("ResizeObserver" in window) new ResizeObserver(() => place(false)).observe(hero);
  }

  // Star bullets: a fresh random order on every visit, never the same
  // star twice in a row
  document.querySelectorAll("ul.points").forEach((list) => {
    let prev = 0;
    list.querySelectorAll("li").forEach((li) => {
      let n;
      do { n = 1 + Math.floor(Math.random() * 4); } while (n === prev);
      prev = n;
      li.classList.add("star-" + n);
    });
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
});
