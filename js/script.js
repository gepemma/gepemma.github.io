
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".navlinks");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
}
document.querySelectorAll(".navlinks a").forEach(a => {
  a.addEventListener("click", () => nav?.classList.remove("open"));
});

const year = document.querySelectorAll("[data-year]");
year.forEach(el => el.textContent = new Date().getFullYear());

document.querySelectorAll("[data-filter]").forEach(input => {
  const target = document.querySelector(input.dataset.filter);
  if (!target) return;
  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    target.querySelectorAll("[data-searchable]").forEach(item => {
      item.style.display = item.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  });
});

document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(btn.dataset.scroll)?.scrollIntoView({behavior:"smooth"});
  });
});
