/* ==========================================================================
   PAGE NAVIGATION
   The nav links don't do real page loads: they swap which .page is visible
   and fade it in. Add a new page by giving it an id="page-<name>" plus a
   matching <a id="nav-<name>"> link in the nav.
   ========================================================================== */
let currentPage = "home";

function showPage(id) {
  const current = document.getElementById("page-" + currentPage);
  current.classList.remove("visible");

  setTimeout(() => {
    current.classList.remove("active");
    const next = document.getElementById("page-" + id);
    next.classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => {
      next.classList.add("visible");
      animateIn(next);
    }, 40);
  }, 220);

  document.querySelectorAll(".nav-links a").forEach((a) => a.classList.remove("active"));
  const navLink = document.getElementById("nav-" + id);
  if (navLink) navLink.classList.add("active");

  currentPage = id;
}

// staggers the .fade-up elements on a page in one at a time
function animateIn(page) {
  page.querySelectorAll(".fade-up").forEach((el, i) => {
    el.classList.remove("visible");
    const delay = el.style.transitionDelay ? parseFloat(el.style.transitionDelay) * 1000 : i * 55;
    setTimeout(() => el.classList.add("visible"), delay + 50);
  });
}

/* ==========================================================================
   LIGHT / DARK THEME TOGGLE
   ========================================================================== */
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  document.getElementById("tlbl").textContent = isDark ? "Light" : "Dark";
}

/* ==========================================================================
   ACCORDION TOGGLE
   Shared by Experience "other roles", Education "other qualifications", and
   Portfolio "details" panels: anything with class="accordion" and an id.
   ========================================================================== */
function toggleAccordion(id) {
  document.getElementById(id).classList.toggle("open");
}

/* ==========================================================================
   PORTFOLIO PHOTO SLIDESHOWS
   ========================================================================== */
const slideState = {};

function initSlideshow(id) {
  const slideshow = document.getElementById(id);
  if (!slideshow) return;

  const imgs = slideshow.querySelectorAll("img");
  const dotsEl = document.getElementById("dots-" + id);
  slideState[id] = 0;

  dotsEl.innerHTML = "";
  imgs.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "slide-dot" + (i === 0 ? " active" : "");
    dot.onclick = () => goToSlide(id, i);
    dotsEl.appendChild(dot);
  });

  // show the first photo immediately instead of waiting for a click
  if (imgs.length) imgs[0].classList.add("active");
}

function goToSlide(id, index) {
  const slideshow = document.getElementById(id);
  const imgs = slideshow.querySelectorAll("img");
  const dots = document.querySelectorAll("#dots-" + id + " .slide-dot");

  imgs[slideState[id]].classList.remove("active");
  dots[slideState[id]].classList.remove("active");
  slideState[id] = index;
  imgs[slideState[id]].classList.add("active");
  dots[slideState[id]].classList.add("active");
}

function slideChange(id, direction) {
  const slideshow = document.getElementById(id);
  const total = slideshow.querySelectorAll("img").length;
  const next = (slideState[id] + direction + total) % total;
  goToSlide(id, next);
}

/* ==========================================================================
   INIT
   Add a project with a real photo slideshow? Add its id to this list.
   Projects using the plain logo header (see index.html) don't need it.
   ========================================================================== */
window.addEventListener("load", () => {
  ["ss-watch", "ss-qr", "ss-info", "ss-makeup", "ss-lmk"].forEach(initSlideshow);

  const home = document.getElementById("page-home");
  home.classList.add("visible");
  animateIn(home);
});
