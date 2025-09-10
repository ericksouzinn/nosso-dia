// Música escondida
const music = document.getElementById("bg-music");

// Chuva de "eu te amo"
function chuvaDeAmor() {
  const texto = document.createElement("div");
  texto.textContent = "eu te amo ❤️";
  texto.style.position = "fixed";
  texto.style.left = Math.random() * window.innerWidth + "px";
  texto.style.top = "-20px";
  texto.style.fontSize = "18px";
  texto.style.color = "white";
  texto.style.animation = "cair 5s linear forwards";
  document.body.appendChild(texto);

  setTimeout(() => texto.remove(), 5000);
}
setInterval(chuvaDeAmor, 400);

// Corações ao clicar
document.addEventListener("click", (e) => {
  criarCoracao(e.pageX, e.pageY);

  // Garantir música tocando
  if (music.paused) {
    music.play().catch(()=>{});
  }
});

function criarCoracao(x, y) {
  const coracao = document.createElement("div");
  coracao.classList.add("coracao");
  coracao.textContent = "💖";
  coracao.style.left = x + "px";
  coracao.style.top = y + "px";
  document.body.appendChild(coracao);

  setTimeout(() => coracao.remove(), 2000);
}

// Explosão de corações ao clicar no botão
function explosaoDeCoracoes() {
  for (let i = 0; i < 20; i++) {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.textContent = "💘";

    // Posição aleatória em volta do centro
    coracao.style.left = (window.innerWidth / 2) + (Math.random() * 200 - 100) + "px";
    coracao.style.top = (window.innerHeight / 2) + (Math.random() * 200 - 100) + "px";

    // Tamanho e duração aleatórios
    coracao.style.fontSize = (16 + Math.random() * 24) + "px";
    coracao.style.animationDuration = (1 + Math.random() * 2) + "s";

    document.body.appendChild(coracao);

    setTimeout(() => coracao.remove(), 3000);
  }
}

document.getElementById("surpresa").addEventListener("click", explosaoDeCoracoes);
