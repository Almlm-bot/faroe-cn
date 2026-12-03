(function () {
  const site = window.SITE;
  if (!site) return;

  const $ = (sel, root) => (root || document).querySelector(sel);

  function get(path) {
    return path.split(".").reduce((obj, key) => (obj == null ? obj : obj[key]), site);
  }

  function setText(el, value) {
    if (el && value != null) el.textContent = value;
  }

  document.querySelectorAll("[data-bind]").forEach((el) => {
    setText(el, get(el.dataset.bind));
  });

  document.querySelectorAll("[data-bind-href]").forEach((el) => {
    const href = get(el.dataset.bindHref);
    if (href) el.setAttribute("href", href);
  });

  const drawerNav = $("#drawerNav");
  if (drawerNav) {
    site.nav.forEach((item) => {
      const a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      a.addEventListener("click", closeDrawer);
      drawerNav.appendChild(a);
    });
  }

  const statsList = $("#statsList");
  if (statsList) {
    site.stats.forEach((stat) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      const span = document.createElement("span");
      strong.textContent = stat.value;
      span.textContent = stat.label;
      li.append(strong, span);
      statsList.appendChild(li);
    });
  }

  function fillProse(id, paragraphs) {
    const box = document.getElementById(id);
    if (!box || !paragraphs) return;
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      box.appendChild(p);
    });
  }

  fillProse("streetProse", site.street.paragraphs);
  fillProse("renewalProse", site.renewal.paragraphs);
  fillProse("theaterProse", site.renewal.theaterParagraphs);
  fillProse("principleProse", site.renewal.principleParagraphs);

  const landmarkList = $("#landmarkList");
  if (landmarkList) {
    site.renewal.landmarks.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      landmarkList.appendChild(li);
    });
  }

  const methodList = $("#methodList");
  if (methodList) {
    site.renewal.methods.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      methodList.appendChild(li);
    });
  }

  const lat = site.map.lat;
  const lon = site.map.lon;
  const pad = 0.0045;
  const bbox = [lon - pad, lat - pad * 0.7, lon + pad, lat + pad * 0.7].join(",");
  const mapFrame = $("#mapFrame");
  if (mapFrame) {
    mapFrame.src =
      "https://www.openstreetmap.org/export/embed.html?bbox=" +
      encodeURIComponent(bbox) +
      "&layer=mapnik&marker=" +
      encodeURIComponent(lat + "," + lon);
  }
  const mapLink = $("#mapLink");
  if (mapLink) {
    mapLink.href =
      "https://www.openstreetmap.org/?mlat=" +
      lat +
      "&mlon=" +
      lon +
      "#map=17/" +
      lat +
      "/" +
      lon;
  }

  const mapWrap = $("#mapFrameWrap");
  function deactivateMap() {
    if (mapWrap) mapWrap.classList.remove("is-active");
  }
  if (mapWrap) {
    mapWrap.addEventListener("click", () => {
      mapWrap.classList.add("is-active");
    });
    mapWrap.addEventListener("mouseleave", deactivateMap);
    window.addEventListener(
      "scroll",
      () => {
        if (mapWrap.classList.contains("is-active")) deactivateMap();
      },
      { passive: true }
    );
    window.addEventListener(
      "wheel",
      (event) => {
        if (!mapWrap.classList.contains("is-active")) return;
        const rect = mapWrap.getBoundingClientRect();
        const over =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;
        if (over) deactivateMap();
      },
      { passive: true }
    );
  }

  const beforeImg = $("#qilouBefore");
  const afterImg = $("#qilouAfter");
  if (beforeImg) {
    beforeImg.src = site.street.beforeSrc;
    beforeImg.alt = site.street.beforeLabel;
  }
  if (afterImg) {
    afterImg.src = site.street.afterSrc;
    afterImg.alt = site.street.afterLabel;
  }

  const range = $("#compareRange");
  const beforeLayer = $("#compareBefore");
  const handle = $(".compare-handle");
  function setCompare(value) {
    const pct = Math.max(0, Math.min(100, Number(value)));
    if (beforeLayer) beforeLayer.style.width = pct + "%";
    if (handle) handle.style.left = pct + "%";
  }
  if (range) {
    setCompare(range.value);
    range.addEventListener("input", () => setCompare(range.value));
  }

  const videoFrame = $("#videoFrame");
  if (videoFrame && site.video.src) {
    videoFrame.replaceChildren();
    const video = document.createElement("video");
    video.controls = true;
    video.src = site.video.src;
    video.setAttribute("playsinline", "");
    videoFrame.appendChild(video);
  }

  const buildingList = $("#buildingList");
  if (buildingList) {
    site.buildings.items.forEach((item) => {
      const article = document.createElement("article");
      article.className = "building reveal";
      article.id = item.id;

      const media = document.createElement("div");
      media.className = "building-media";
      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        media.appendChild(img);
      } else {
        media.textContent = item.imageLabel + " · " + item.name;
      }

      const body = document.createElement("div");
      const year = document.createElement("p");
      year.className = "building-year";
      year.textContent = item.year;
      const heading = document.createElement("h3");
      heading.textContent = item.name;
      body.append(year, heading);
      item.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.className = "prose-line";
        p.style.color = "var(--muted)";
        p.style.fontWeight = "300";
        p.style.margin = "0 0 0.9rem";
        p.textContent = text;
        body.appendChild(p);
      });

      if (item.floors) {
        const floors = document.createElement("ul");
        floors.className = "floors";
        item.floors.forEach((floor) => {
          const li = document.createElement("li");
          const strong = document.createElement("strong");
          const span = document.createElement("span");
          strong.textContent = floor.level;
          span.textContent = floor.use;
          li.append(strong, span);
          floors.appendChild(li);
        });
        body.appendChild(floors);
      }

      article.append(media, body);
      buildingList.appendChild(article);
    });
  }

  const timelineList = $("#timelineList");
  if (timelineList) {
    site.timeline.items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "reveal";
      const time = document.createElement("time");
      time.textContent = item.year;
      const p = document.createElement("p");
      p.textContent = item.text;
      li.append(time, p);
      timelineList.appendChild(li);
    });
  }

  const header = $("#siteHeader");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const drawer = $("#navDrawer");
  const menuBtn = $("#menuToggle");
  function openDrawer() {
    if (!drawer || !menuBtn) return;
    drawer.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    if (!drawer || !menuBtn) return;
    drawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (menuBtn) menuBtn.addEventListener("click", openDrawer);
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrawer();
  });

  const navLinks = [...document.querySelectorAll(".nav-desktop a")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );
    sections.forEach((section) => io.observe(section));
  }

  document.querySelectorAll(".section, .close-band, .stats-band").forEach((el) => {
    el.classList.add("reveal");
  });
  if ("IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            reveal.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
  }
})();
