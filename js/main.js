(() => {
  const WHATSAPP_NUMBER = "2349040594952";

  // Header border once the page is scrolled
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mark the current page in the navigation
  const nav = document.querySelector(".nav");
  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (nav) {
    nav.querySelectorAll("a:not(.btn):not(.nav-phone)").forEach((link) => {
      if ((link.getAttribute("href") || "").toLowerCase() === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  // Mobile menu
  const menuButton = document.querySelector(".menu-toggle");
  const setMenu = (open) => {
    if (!nav || !menuButton) return;
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  };
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  }

  // Open WhatsApp with a prepared message. A real link click is less likely
  // to be blocked than window.open on mobile browsers.
  const openWhatsApp = (text) => {
    const link = document.createElement("a");
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    link.target = "_blank";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Brief forms build a WhatsApp message from the visitor's choices
  document.querySelectorAll("[data-brief]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const get = (k) => (data.get(k) || "").toString().trim();
      const lines = ["Hello Urban Sahara, here is my property brief."];
      if (get("name")) lines.push(`Name: ${get("name")}`);
      if (get("intent")) lines.push(`I want to: ${get("intent")}`);
      if (get("type")) lines.push(`Property type: ${get("type")}`);
      if (get("area")) lines.push(`Area: ${get("area")}`);
      if (get("budget")) lines.push(`Budget: ${get("budget")}`);
      if (get("timeline")) lines.push(`When: ${get("timeline")}`);
      if (get("message")) lines.push(`Other details: ${get("message")}`);
      openWhatsApp(lines.join("\n"));
    });
  });

  // Area buttons fill in the brief strip, or open WhatsApp directly
  document.querySelectorAll("[data-area]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const area = btn.dataset.area;
      const select = document.querySelector("#brief [name='area']");
      if (select) {
        if (![...select.options].some((o) => o.value === area)) select.add(new Option(area, area));
        select.value = area;
        document.getElementById("brief").scrollIntoView({ behavior: "smooth", block: "center" });
        select.focus({ preventScroll: true });
      } else {
        openWhatsApp(`Hello Urban Sahara, I'm interested in property in ${area}.`);
      }
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
