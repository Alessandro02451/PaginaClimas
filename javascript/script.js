document.addEventListener("DOMContentLoaded", () => {

  /* CARRUSEL */
  const images = document.querySelectorAll(".contcarrusel img");
  const dots = document.querySelectorAll(".dot");
  const nextBtn = document.querySelector(".btnnext");
  const prevBtn = document.querySelector(".btnprev");

  let index = 0;
  let intervalo;

  if (images.length === 0) return;

  function mostrarImagen(i) {
    images.forEach(img => img.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    images[i].classList.add("active");
    if (dots[i]) dots[i].classList.add("active");
  }

  function siguiente() {
    index = (index + 1) % images.length;
    mostrarImagen(index);
  }

  function anterior() {
    index = (index - 1 + images.length) % images.length;
    mostrarImagen(index);
  }

  function iniciarAuto() {
    intervalo = setInterval(siguiente, 4000);
  }

  function reiniciarAuto() {
    clearInterval(intervalo);
    iniciarAuto();
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      siguiente();
      reiniciarAuto();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      anterior();
      reiniciarAuto();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      mostrarImagen(index);
      reiniciarAuto();
    });
  });

  iniciarAuto();
});
