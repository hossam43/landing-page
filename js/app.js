/**
 * Landing Page — dynamic navigation
 *
 * 1. Build the navbar from the <section> elements (add a section → it shows up in the nav)
 * 2. Smooth-scroll to a section when its link is clicked
 * 3. Highlight the section in view and its nav link (IntersectionObserver)
 * 4. Nav background on scroll, mobile burger menu, back-to-top button
 */

const navList = document.getElementById("navbar__list");
const sections = document.querySelectorAll("main section");
const nav = document.querySelector("nav");
const burger = document.querySelector(".burger_icon");
const toTop = document.querySelector(".to-top");
const ACTIVE = "your-active-class";

// ── 1. Build the nav ─────────────────────────────────────────
const fragment = document.createDocumentFragment();

sections.forEach((section) => {
  const title = section.dataset.nav || section.querySelector("h2")?.textContent.trim();
  const li = document.createElement("li");
  const link = document.createElement("a");

  link.textContent = title;
  link.href = `#${section.id}`;
  link.dataset.nav = section.id;
  link.className = "menu__link";

  li.append(link);
  fragment.append(li);
});

navList.append(fragment);

// ── 2. Smooth scroll (event delegation: one listener for all links) ──
const closeMenu = () => {
  navList.classList.remove("show-nav");
  burger.setAttribute("aria-expanded", "false");
};

navList.addEventListener("click", (e) => {
  const link = e.target.closest("a.menu__link");
  if (!link) return;
  e.preventDefault();
  document.getElementById(link.dataset.nav).scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", link.hash); // keep the URL shareable
  closeMenu();
});

// ── 3. Active section + active link ─────────────────────────
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = navList.querySelector(`[data-nav="${entry.target.id}"]`);
      entry.target.classList.toggle(ACTIVE, entry.isIntersecting);
      link?.classList.toggle("highlighted", entry.isIntersecting);
      if (entry.isIntersecting) link?.setAttribute("aria-current", "true");
      else link?.removeAttribute("aria-current");
    });
  },
  // A section counts as "active" when it crosses the middle band of the screen.
  // (A fixed 60% threshold never fires for sections taller than the viewport.)
  { rootMargin: "-45% 0px -45% 0px" }
);

sections.forEach((section) => observer.observe(section));

// ── 4a. Nav background + back-to-top button on scroll ─────────
window.addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("scroll-effect", window.scrollY >= 600);
    toTop.classList.toggle("visible", window.scrollY >= 900);
  },
  { passive: true }
);

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ── 4b. Burger menu ──────────────────────────────────────────
burger.addEventListener("click", () => {
  const open = navList.classList.toggle("show-nav");
  burger.setAttribute("aria-expanded", String(open));
});

// Close the mobile menu with Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
