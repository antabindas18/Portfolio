// Antabin Das — Developer Portfolio Scripts

document.addEventListener("DOMContentLoaded", () => {
  initActiveNavHighlight();
  initExternalLinkSecurity();
  initOptionalJsonHydration();
});

function initActiveNavHighlight() {
  const sections = document.querySelectorAll("header[id], section[id], footer[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  if (!sections.length || !navLinks.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isMatch);
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

function initExternalLinkSecurity() {
  document.querySelectorAll('a[target="_blank"]').forEach((anchor) => {
    const relTokens = new Set((anchor.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
    relTokens.add("noopener");
    relTokens.add("noreferrer");
    anchor.setAttribute("rel", Array.from(relTokens).join(" "));
  });
}

async function initOptionalJsonHydration() {
  const hydrateAttr = document.body.dataset.hydrateJson;
  if (!hydrateAttr) return;

  try {
    const res = await fetch("./portfolio.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();

    const heading = document.querySelector(".hero h1");
    const bio = document.querySelector(".hero p");
    if (data.profile?.name && heading) {
      heading.innerHTML = `Hi, I'm ${escapeHtml(data.profile.name)}<span class="cursor"></span>`;
    }
    if (data.profile?.bio && bio) {
      bio.textContent = data.profile.bio;
    }
  } catch {
    // Fallback gracefully to static HTML content
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
