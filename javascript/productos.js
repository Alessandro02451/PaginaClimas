const visor = document.getElementById("visor");
const visorImg = document.getElementById("visorImg");
const miniaturas = document.getElementById("miniaturas");
const cerrar = document.querySelector(".cerrar");
const imgProductos = document.querySelectorAll(".imgproducto");

/* VARIABLES ZOOM */
let scale = 1.8;
let posX = 0;
let posY = 0;
let startX, startY;
let dragging = false;

/* ABRIR VISOR */
imgProductos.forEach(imgProducto => {
  imgProducto.addEventListener("click", () => {
    const images = imgProducto.dataset.images.split(",");

    visor.style.display = "flex";
    cargarImagen(images[0]);

    miniaturas.innerHTML = "";
    images.forEach(src => {
      const img = document.createElement("img");
      img.src = src;
      img.addEventListener("click", () => cargarImagen(src));
      miniaturas.appendChild(img);
    });
  });
});

/* CERRAR */
cerrar.addEventListener("click", () => {
  visor.style.display = "none";
});

/* CARGAR IMAGEN */
function cargarImagen(src) {
  visorImg.src = src;
  scale = 2;
  posX = 0;
  posY = 0;
  actualizarTransform();
}

/* ZOOM */
visorImg.addEventListener("wheel", e => {
  e.preventDefault();
  scale += e.deltaY * -0.001;
  scale = Math.min(Math.max(1, scale), 4);
  actualizarTransform();
});

/*  ARRASTRAR */
visorImg.addEventListener("mousedown", e => {
  dragging = true;
  startX = e.clientX - posX;
  startY = e.clientY - posY;
  visorImg.style.cursor = "grabbing";
});

window.addEventListener("mouseup", () => {
  dragging = false;
  visorImg.style.cursor = "grab";
});

window.addEventListener("mousemove", e => {
  if (!dragging) return;
  posX = e.clientX - startX;
  posY = e.clientY - startY;
  actualizarTransform();
});

/* AJUSTE*/

visorImg.onload = () => {
  const cont = document.querySelector(".visorimgcontenedor");
  const scaleX = cont.clientWidth / visorImg.naturalWidth;
  const scaleY = cont.clientHeight / visorImg.naturalHeight;
  scale = Math.min(scaleX, scaleY);
  actualizarTransform();
};

/* TRANSFORM */
function actualizarTransform() {
  visorImg.style.transform = `translate(${posX}px, ${posY}px) scale(${scale})`;
}
