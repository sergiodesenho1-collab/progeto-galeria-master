let intervaloAuto = null;
function ampliar(img) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  lightbox.style.display = "flex";
  lightboxImg.src = img.src;
}

function iniciarAutoPlay() {
  pararAutoPlay(); // evita duplicar intervalos

  intervaloAuto = setInterval(() => {
    nextImage();
  }, 8000); // 3 segundos (mude se quiser)
}

function pararAutoPlay() {
  if (intervaloAuto) {
    clearInterval(intervaloAuto);
    intervaloAuto = null;
  }
}

function fecharImagem() {
  document.getElementById("lightbox").style.display = "none";
  pararAutoPlay();
}

function fecharImagem() {
  document.getElementById("lightbox").style.display = "none";
}
let currentIndex = 0;
let images = [];

document.addEventListener("DOMContentLoaded", () => {
  images = Array.from(document.querySelectorAll("figure img"));

  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      abrirImagem(index);
    });
  });

  // SWIPE (celular)
  let startX = 0;

  document.getElementById("lightbox").addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  document.getElementById("lightbox").addEventListener("touchend", (e) => {
    let endX = e.changedTouches[0].clientX;

    if (startX - endX > 50) {
      nextImage();
    } else if (endX - startX > 50) {
      prevImage();
    }
  });
});

function abrirImagem(index) {
  currentIndex = index;

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  lightbox.style.display = "flex";
  lightboxImg.src = images[currentIndex].src;

  // inicia troca automática
  iniciarAutoPlay();
}

function fecharImagem() {
  document.getElementById("lightbox").style.display = "none";
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  document.getElementById("lightbox-img").src = images[currentIndex].src;
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  document.getElementById("lightbox-img").src = images[currentIndex].src;
}

const button = document.getElementById("toggleTheme");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    button.textContent = "☀️ Modo Dia";
  } else {
    button.textContent = "🌙 Modo Noite";
  }
});
const imagens = document.querySelectorAll("figure img");

let indiceAtual = 0;

function ampliar(img) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  indiceAtual = [...imagens].indexOf(img);

  lightbox.style.display = "flex";
  lightboxImg.src = img.src;
}

function fecharImagem() {
  document.getElementById("lightbox").style.display = "none";
}

function proximaImagem() {
  indiceAtual++;

  if (indiceAtual >= imagens.length) {
    indiceAtual = 0;
  }

  document.getElementById("lightbox-img").src = imagens[indiceAtual].src;
}

function imagemAnterior() {
  indiceAtual--;

  if (indiceAtual < 0) {
    indiceAtual = imagens.length - 1;
  }

  document.getElementById("lightbox-img").src = imagens[indiceAtual].src;
}
