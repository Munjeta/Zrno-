/* Gallery: click a photo to open it large; arrows, swipe and Escape work in the big view. */
(() => {
  const box = document.getElementById("lightbox");
  const btns = [...document.querySelectorAll(".gallery__btn")];
  if (!box || !btns.length || typeof box.showModal !== "function") return;
  const img = box.querySelector(".lightbox__img");
  const cap = box.querySelector(".lightbox__cap");
  let i = 0, opener = null;

  const show = (n) => {
    i = (n + btns.length) % btns.length;
    const b = btns[i];
    img.src = b.dataset.full;
    img.alt = b.querySelector("img").alt;
    cap.textContent = `${b.dataset.caption}  ·  ${i + 1} / ${btns.length}`;
  };

  btns.forEach((b, n) => b.addEventListener("click", () => {
    opener = b;
    show(n);
    box.showModal();
    document.documentElement.style.overflow = "hidden";
  }));

  box.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    opener?.focus({ preventScroll: true });
  });
  box.querySelector(".lightbox__close").addEventListener("click", () => box.close());
  box.querySelector(".lightbox__nav--prev").addEventListener("click", () => show(i - 1));
  box.querySelector(".lightbox__nav--next").addEventListener("click", () => show(i + 1));
  // Click on the dark area around the photo closes it.
  box.addEventListener("click", (e) => { if (e.target === box || e.target.classList.contains("lightbox__fig")) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(i + 1);
    if (e.key === "ArrowLeft") show(i - 1);
  });

  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
})();
