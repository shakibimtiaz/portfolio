(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Posts (rendered before the reveal observer is set up) ----------
  const CATEGORY_LABELS = {
    engineering: "Engineering",
    career: "Career",
    speaking: "Speaking & hosting",
    community: "Community",
    creative: "Creative",
  };
  const posts = window.POSTS || [];
  const grid = document.getElementById("postGrid");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  if (grid) {
    grid.innerHTML = posts
      .map((p, i) => {
        const cover = p.images[0];
        const count = p.video
          ? `<span class="post__count">▶ Video</span>`
          : p.images.length > 1 ? `<span class="post__count">📷 ${p.images.length}</span>` : "";
        const date = p.date ? `<span>· ${esc(p.date)}</span>` : "";
        return `
          <button class="post reveal" data-index="${i}" data-category="${p.category}" aria-haspopup="dialog">
            <div class="post__cover">
              <img src="${cover.src}" alt="${esc(cover.alt)}" loading="lazy" class="${cover.fit === "contain" ? "contain" : ""}" />
              ${count}
            </div>
            <div class="post__body">
              <p class="post__meta"><span class="post__cat">${CATEGORY_LABELS[p.category] || p.category}</span>${date}</p>
              <h3 class="post__title">${esc(p.title)}</h3>
              <p class="post__excerpt">${esc(p.excerpt)}</p>
              <span class="post__more">Read post →</span>
            </div>
          </button>`;
      })
      .join("");

    // Filters + "See all" (show the first 6 matching posts until expanded)
    const PAGE_SIZE = 6;
    const filters = document.querySelectorAll(".filter");
    const moreWrap = document.getElementById("postsMore");
    const moreBtn = document.getElementById("postsMoreBtn");
    let activeFilter = "all";
    let expanded = false;

    const applyView = () => {
      let shown = 0, matching = 0;
      grid.querySelectorAll(".post").forEach((card) => {
        const match = activeFilter === "all" || card.dataset.category === activeFilter;
        if (match) matching++;
        const show = match && (expanded || shown < PAGE_SIZE);
        if (show) shown++;
        card.hidden = !show;
      });
      moreWrap.hidden = matching <= PAGE_SIZE;
      moreBtn.textContent = expanded ? "Show less" : `See all posts (${matching})`;
      moreBtn.setAttribute("aria-expanded", String(expanded));
    };

    filters.forEach((btn) =>
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        expanded = false;
        filters.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        applyView();
        grid.querySelectorAll(".post:not([hidden])").forEach((c) => c.classList.add("visible"));
      })
    );

    moreBtn.addEventListener("click", () => {
      const wasExpanded = expanded;
      expanded = !expanded;
      applyView();
      grid.querySelectorAll(".post:not([hidden])").forEach((c) => c.classList.add("visible"));
      if (wasExpanded) document.getElementById("posts").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });

    applyView();

    // Viewer
    const modal = document.getElementById("postModal");
    const mImg = document.getElementById("postModalImg");
    const mThumbs = document.getElementById("postThumbs");
    const mTitle = document.getElementById("postModalTitle");
    const mMeta = document.getElementById("postModalMeta");
    const mBody = document.getElementById("postModalBody");
    const prev = document.getElementById("postPrev");
    const next = document.getElementById("postNext");
    let current = null, photo = 0;

    const mMedia = modal.querySelector(".post-modal__media");
    const clearVideo = () => mMedia.querySelector("iframe")?.remove();

    const showPhoto = (n) => {
      const imgs = current.images;
      photo = (n + imgs.length) % imgs.length;
      const im = imgs[photo];
      mImg.src = im.src;
      mImg.alt = im.alt;
      mImg.className = im.fit === "contain" ? "contain" : "";
      mThumbs.querySelectorAll("button").forEach((b, i) => b.classList.toggle("is-active", i === photo));
    };

    const openPost = (i) => {
      current = posts[i];
      mTitle.textContent = current.title;
      mMeta.textContent = [CATEGORY_LABELS[current.category], current.date].filter(Boolean).join(" · ");
      mBody.innerHTML = current.body;
      const multi = current.images.length > 1;
      prev.hidden = next.hidden = !multi;
      mThumbs.innerHTML = multi
        ? current.images.map((im, k) => `<button aria-label="Photo ${k + 1}"><img src="${im.src}" alt="" /></button>`).join("")
        : "";
      mThumbs.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => showPhoto(k)));
      clearVideo();
      mImg.hidden = Boolean(current.video);
      if (current.video) {
        const f = document.createElement("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${current.video}?rel=0`;
        f.title = current.title;
        f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        f.allowFullscreen = true;
        f.referrerPolicy = "strict-origin-when-cross-origin";
        mMedia.prepend(f);
      } else {
        showPhoto(0);
      }
      modal.showModal();
      document.body.classList.add("modal-open");
      modal.querySelector(".post-modal__content").scrollTop = 0;
    };

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".post");
      if (card) openPost(Number(card.dataset.index));
    });
    prev.addEventListener("click", () => showPhoto(photo - 1));
    next.addEventListener("click", () => showPhoto(photo + 1));
    document.getElementById("postModalClose").addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
    modal.addEventListener("close", () => { clearVideo(); document.body.classList.remove("modal-open"); });
    modal.addEventListener("keydown", (e) => {
      if (!current || current.images.length < 2) return;
      if (e.key === "ArrowLeft") showPhoto(photo - 1);
      if (e.key === "ArrowRight") showPhoto(photo + 1);
    });
  }

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Nav background on scroll
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight the nav link of the section in view
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // Reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  // Count-up stats
  const counters = document.querySelectorAll("[data-count]");
  const render = (el, value) => {
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split(".")[1] || "").length;
    el.textContent = (decimals ? value.toFixed(decimals) : Math.round(value)) + (el.dataset.suffix || "");
    return target;
  };
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    if (reduceMotion) return render(el, target);
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      render(el, target * eased);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const countIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          countIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => countIO.observe(c));

  // Typed role line
  const typed = document.getElementById("typed");
  const roles = [
    "Flutter Developer",
    "Offline-first app engineer",
    "On-device AI for mobile",
    "State management · GetX · Riverpod · Provider",
  ];
  if (!reduceMotion && typed) {
    let r = 0, i = roles[0].length, deleting = true;
    const tick = () => {
      const word = roles[r];
      i += deleting ? -1 : 1;
      typed.textContent = word.slice(0, i);
      let delay = deleting ? 35 : 70;
      if (!deleting && i === word.length) { deleting = true; delay = 2000; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2200);
  }
})();
