const workSections = window.workSections;

const workRoot = document.querySelector("#work-sections");

const arrow = '<span aria-hidden="true">↗</span>';

function makeLink(link, title) {
  const label = `${link.label} — ${title}`;
  return `<a class="project-link" href="${link.href}" target="_blank" rel="noopener noreferrer" aria-label="${label}">${link.label} ${arrow}</a>`;
}

function makeProject(project) {
  const links = project.links.map((link) => makeLink(link, project.title)).join("");
  const imageHref = project.imageHref || project.links[0].href;
  const mediaClasses = [
    "project-media",
    project.imageFit === "contain" ? "project-media--contain" : "",
    project.mediaClass || "",
  ].filter(Boolean).join(" ");
  return `
    <article class="project-card${project.featured ? " project-card--featured" : ""}">
      <a class="project-image-link" href="${imageHref}" target="_blank" rel="noopener noreferrer" aria-label="Open ${project.title}">
        <figure class="${mediaClasses}">
          <img src="${project.image}" alt="${project.alt}" loading="lazy" decoding="async" />
        </figure>
      </a>
      <div class="project-details">
        <p class="project-type">${project.type}</p>
        <h3><a href="${project.links[0].href}" target="_blank" rel="noopener noreferrer">${project.title} ${arrow}</a></h3>
        <p class="project-description">${project.description}</p>
        <div class="project-links">${links}</div>
      </div>
    </article>`;
}

function makeSection(section) {
  return `
    <section class="work-section section" id="${section.id}" aria-labelledby="${section.id}-title">
      <div class="shell">
        <header class="work-section-header">
          <div>
            <h2 id="${section.id}-title">${section.title}</h2>
          </div>
          <p class="section-description">${section.description}</p>
        </header>
        <div class="project-grid">${section.projects.map(makeProject).join("")}</div>
      </div>
    </section>`;
}

workRoot.innerHTML = workSections.map(makeSection).join("");

if (window.location.hash) {
  requestAnimationFrame(() => {
    const target = document.querySelector(window.location.hash);
    if (!target) return;

    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    target.scrollIntoView();
    document.documentElement.style.scrollBehavior = previousScrollBehavior;
  });
}

const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);
    if (!visible) return;

    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${visible.target.id}`;
      link.toggleAttribute("aria-current", active);
    });
  },
  { rootMargin: "-32% 0px -58% 0px", threshold: 0 },
);

sections.forEach((section) => observer.observe(section));
