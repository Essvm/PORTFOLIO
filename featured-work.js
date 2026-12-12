(() => {
  const stage = document.querySelector("#ink-stage");
  if (!stage) return;

  const scenes = {
    break: {file: "assets/break/01.webp", width: 1122, height: 1122, title: "BREAK", category: "Identity & campaign", backdrop: "BREAK", link: "break.html", alt: "BREAK poster with a chocolate cookie split open"},
    eish: {file: "assets/eish/01_open_circle_cover.webp", width: 2048, height: 701, title: "EISH / OPEN CIRCLE", category: "Brand identity", backdrop: "EISH", link: "eish-open-circle.html", alt: "EISH identity on a street poster, cap and tote"},
    "street-kicks": {file: "street-kicks-box-hero.webp", width: 1024, height: 1024, title: "NEXT / STREET KICKS", category: "Packaging & art direction", backdrop: "KICKS", link: "street-kicks.html", alt: "Lime-green NEXT Street Kicks packaging"}
  };
  const options = document.querySelector(".ink-options");
  const image = document.querySelector("#ink-art");
  const link = document.querySelector("#ink-open");
  const caption = document.querySelector("#ink-title");
  const category = document.querySelector("#ink-kind");
  const backdrop = document.querySelector("#ink-type");
  const print = document.querySelector("#ink-print");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animation;

  options.addEventListener("click", event => {
    const button = event.target.closest(".ink-option");
    if (!button || button.getAttribute("aria-pressed") === "true") return;
    const scene = scenes[button.dataset.scene];
    document.body.dataset.scene = button.dataset.scene;
    for (const option of options.querySelectorAll(".ink-option")) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    image.src = scene.file;
    image.alt = scene.alt;
    for (const size of ["width", "height"]) {
      if (scene[size]) image.setAttribute(size, scene[size]);
      else image.removeAttribute(size);
    }
    caption.textContent = scene.title;
    category.textContent = scene.category;
    backdrop.textContent = scene.backdrop;
    link.href = scene.link;
    animation?.cancel();
    if (!reducedMotion.matches) {
      animation = print.animate(
        [{opacity: 0, translate: "0 28px", scale: ".94"}, {opacity: 1, translate: "0 0", scale: "1"}],
        {duration: 430, easing: "cubic-bezier(.17,.75,.22,1)"}
      );
    }
  });

  document.addEventListener("portfolio:featured-project", ({detail}) => {
    if (options.querySelector('[data-scene="featured"]') || Object.values(scenes).some(scene => scene.link === detail.url)) return;
    scenes.featured = {
      file: detail.image, alt: detail.title, title: detail.title, category: detail.label,
      link: detail.url, backdrop: "WORK"
    };
    const button = document.createElement("button");
    const thumbnail = document.createElement("img");
    const title = document.createElement("span");
    button.type = "button";
    button.className = "ink-option";
    button.dataset.scene = "featured";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-controls", "ink-stage");
    thumbnail.src = detail.image;
    thumbnail.alt = "";
    title.textContent = detail.navTitle || detail.title;
    button.append(thumbnail, title);
    options.append(button);
  });

  stage.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || reducedMotion.matches) return;
    const bounds = stage.getBoundingClientRect();
    stage.style.setProperty("--x", ((event.clientX - bounds.left) / bounds.width - .5) * 20 + "px");
    stage.style.setProperty("--y", ((event.clientY - bounds.top) / bounds.height - .5) * 20 + "px");
  });
  stage.addEventListener("pointerleave", () => {
    stage.style.removeProperty("--x");
    stage.style.removeProperty("--y");
  });
})();
