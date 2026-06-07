(function () {
  "use strict";

  const CANVAS_W = 1920;
  const CANVAS_H = 1080;
  const canvas = document.getElementById("canvas");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dotsWrap = document.querySelector(".dots");
  let current = 0;

  function fitCanvas() {
    const scale = Math.min(window.innerWidth / CANVAS_W, window.innerHeight / CANVAS_H);
    const x = (window.innerWidth - CANVAS_W * scale) / 2;
    const y = (window.innerHeight - CANVAS_H * scale) / 2;
    canvas.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }

  function setStrokeLengths(slide) {
    slide.querySelectorAll("path, ellipse, circle, rect, line").forEach((shape) => {
      if (typeof shape.getTotalLength !== "function") return;
      try {
        const len = Math.ceil(shape.getTotalLength()) + 12;
        shape.style.setProperty("--dash", len);
      } catch (_) {
        // Some SVG elements in Safari can throw for text-adjacent nodes.
      }
    });
  }

  function show(index) {
    const next = (index + slides.length) % slides.length;
    slides[current].classList.remove("is-active");
    current = next;
    slides[current].classList.add("is-active");
    updateDots();
    setStrokeLengths(slides[current]);
  }

  function updateDots() {
    dotsWrap.querySelectorAll(".dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }

  function initDots() {
    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.className = `dot${i === current ? " active" : ""}`;
      dotsWrap.appendChild(dot);
    });
  }

  document.querySelectorAll("[data-dir]").forEach((btn) => {
    btn.addEventListener("click", () => show(current + Number(btn.dataset.dir)));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === " ") show(current + 1);
    if (event.key === "ArrowLeft") show(current - 1);
  });

  canvas.addEventListener("click", (event) => {
    if (event.target.closest(".deck-nav")) return;
    show(current + 1);
  });

  window.addEventListener("resize", fitCanvas, { passive: true });

  fitCanvas();
  initDots();
  slides.forEach(setStrokeLengths);
})();
