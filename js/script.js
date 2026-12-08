// 1. MENU MOBILE
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("aberto");
});

const linksMenu = document.querySelectorAll(".nav-links a");
linksMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("aberto");
  });
});

// 2. CARROSSEL "OS FAVORITOS DA CASA" (DESKTOP + SWIPE MOBILE)
const listaCards = document.getElementById("listaCards");
const cards = document.querySelectorAll(".burger-card");
const bolinhas = document.querySelectorAll(".bolinha");
const btnAnterior = document.getElementById("btnAnterior");
const btnProximo = document.getElementById("btnProximo");
let slideAtual = 0;

function atualizarDestaqueCard(indice) {
  slideAtual = indice;
  cards.forEach(function (card, i) {
    card.classList.toggle("ativo", i === slideAtual);
  });
  bolinhas.forEach(function (bolinha, i) {
    bolinha.classList.toggle("ativa", i === slideAtual);
  });
}

function mostrarSlide(indice) {
  if (indice < 0) {
    indice = cards.length - 1;
  } else if (indice >= cards.length) {
    indice = 0;
  }

  atualizarDestaqueCard(indice);

  if (window.innerWidth <= 900 && listaCards && cards[indice]) {
    const card = cards[indice];
    const destinoScroll = card.offsetLeft - (listaCards.clientWidth - card.clientWidth) / 2;
    listaCards.scrollTo({
      left: destinoScroll,
      behavior: "smooth"
    });
  }
}

function irParaSlide(indice) {
  mostrarSlide(indice);
}

btnAnterior.addEventListener("click", function () {
  mostrarSlide(slideAtual - 1);
});

btnProximo.addEventListener("click", function () {
  mostrarSlide(slideAtual + 1);
});

if (listaCards) {
  listaCards.addEventListener("scroll", function () {
    if (window.innerWidth > 900) return;

    const centroContainer = listaCards.scrollLeft + listaCards.clientWidth / 2;
    let maisProximo = 0;
    let menorDistancia = Infinity;

    cards.forEach(function (card, i) {
      const centroCard = card.offsetLeft + card.clientWidth / 2;
      const distancia = Math.abs(centroContainer - centroCard);
      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        maisProximo = i;
      }
    });

    if (maisProximo !== slideAtual) {
      atualizarDestaqueCard(maisProximo);
    }
  }, { passive: true });
}

// 3. STORIES ("NOSSO ESPAÇO" — ARRASTE REAL NO MOUSE E DEDO + CLIQUE ESQUERDA/DIREITA)
const storiesBox = document.getElementById("storiesEspaco");
const storiesTrilho = document.querySelector(".stories-slides");
const storySlides = document.querySelectorAll(".story-slide");
const storyBarras = document.querySelectorAll(".story-barra-progresso");
const tempoStory = 5000;
let storyAtual = 0;
let timerStory = null;
let houveArrasteStory = false;

function atualizarPosicaoTrilho(offsetPx = 0, animar = true) {
  if (!storiesTrilho) return;
  storiesTrilho.style.transition = animar
    ? "transform 0.38s cubic-bezier(0.25, 1, 0.5, 1)"
    : "none";
  storiesTrilho.style.transform = `translate3d(calc(-${storyAtual * 100}% + ${offsetPx}px), 0, 0)`;
}

function iniciarStory(indice) {
  clearTimeout(timerStory);

  if (indice >= storySlides.length) {
    storyAtual = 0;
  } else if (indice < 0) {
    storyAtual = storySlides.length - 1;
  } else {
    storyAtual = indice;
  }

  atualizarPosicaoTrilho(0, true);

  storyBarras.forEach(function (barra, i) {
    barra.style.transition = "none";
    if (i < storyAtual) {
      barra.style.width = "100%";
    } else if (i > storyAtual) {
      barra.style.width = "0%";
    } else {
      barra.style.width = "0%";
      void barra.offsetWidth;
      barra.style.transition = "width " + tempoStory + "ms linear";
      barra.style.width = "100%";
    }
  });

  timerStory = setTimeout(function () {
    iniciarStory(storyAtual + 1);
  }, tempoStory);
}

function mudarStory(direcao) {
  if (houveArrasteStory) return;
  iniciarStory(storyAtual + direcao);
}

function selecionarStory(evento, indice) {
  evento.stopPropagation();
  iniciarStory(indice);
}

// Arraste interativo unificado (Desktop Mouse + Mobile Touch)
if (storiesBox && storiesTrilho) {
  let ponteiroAtivo = false;
  let inicioX = 0;
  let inicioY = 0;
  let deltaAtualX = 0;
  let arrastandoStory = false;

  storiesBox.addEventListener("pointerdown", function (e) {
    if (e.target.closest(".stories-barras")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    ponteiroAtivo = true;
    inicioX = e.clientX;
    inicioY = e.clientY;
    deltaAtualX = 0;
    arrastandoStory = false;
    houveArrasteStory = false;
  });

  window.addEventListener("pointermove", function (e) {
    if (!ponteiroAtivo) return;

    const dx = e.clientX - inicioX;
    const dy = e.clientY - inicioY;

    if (!arrastandoStory && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
      arrastandoStory = true;
      houveArrasteStory = true;
      clearTimeout(timerStory);
      storiesBox.style.cursor = "grabbing";
    }

    if (arrastandoStory) {
      deltaAtualX = dx;
      const noLimite = (storyAtual === 0 && dx > 0) || (storyAtual === storySlides.length - 1 && dx < 0);
      const deslocamento = noLimite ? dx * 0.35 : dx;
      atualizarPosicaoTrilho(deslocamento, false);
    }
  });

  function finalizarArrasteStory() {
    if (!ponteiroAtivo) return;
    ponteiroAtivo = false;
    storiesBox.style.cursor = "";

    if (arrastandoStory) {
      const limiteTroca = storiesBox.offsetWidth * 0.2;
      if (deltaAtualX < -limiteTroca) {
        iniciarStory(storyAtual + 1);
      } else if (deltaAtualX > limiteTroca) {
        iniciarStory(storyAtual - 1);
      } else {
        iniciarStory(storyAtual);
      }

      // Libera cliques normais logo após o evento click do navegador disparar
      setTimeout(function () {
        houveArrasteStory = false;
      }, 60);
    }

    arrastandoStory = false;
    deltaAtualX = 0;
  }

  window.addEventListener("pointerup", finalizarArrasteStory);
  window.addEventListener("pointercancel", finalizarArrasteStory);
}

iniciarStory(0);

// 4. CARRINHO DE COMPRAS E MODAL
let carrinho = [];

const modalPedido = document.getElementById("modalPedido");
const textoModal = document.getElementById("textoModal");
const carrinhoFundo = document.getElementById("carrinhoFundo");
const btnAbrirCarrinho = document.getElementById("btnAbrirCarrinho");
const btnFecharCarrinho = document.getElementById("btnFecharCarrinho");
const carrinhoItens = document.getElementById("carrinhoItens");
const carrinhoTotal = document.getElementById("carrinhoTotal");
const contadorCarrinho = document.getElementById("contadorCarrinho");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function adicionarItem(nome, preco, imagem) {
  const itemExistente = carrinho.find(function (item) {
    return item.nome === nome;
  });

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      nome: nome,
      preco: preco,
      imagem: imagem,
      quantidade: 1
    });
  }

  atualizarCarrinho();

  textoModal.textContent = nome + " foi adicionado ao seu carrinho!";
  modalPedido.classList.add("aberto");
}

function alterarQuantidade(indice, mudanca) {
  carrinho[indice].quantidade += mudanca;

  if (carrinho[indice].quantidade <= 0) {
    carrinho.splice(indice, 1);
  }

  atualizarCarrinho();
}

function removerItem(indice) {
  carrinho.splice(indice, 1);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  carrinhoItens.innerHTML = "";
  let total = 0;
  let totalUnidades = 0;

  if (carrinho.length === 0) {
    carrinhoItens.innerHTML = '<p class="carrinho-vazio">Seu carrinho ainda está vazio.</p>';
    carrinhoTotal.textContent = "R$ 0,00";
    contadorCarrinho.textContent = "0";
    return;
  }

  carrinho.forEach(function (item, indice) {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;
    totalUnidades += item.quantidade;

    const divItem = document.createElement("div");
    divItem.className = "item-carrinho";
    divItem.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}" />
      <div class="item-detalhes">
        <h4>${item.nome}</h4>
        <span>${formatarMoeda(subtotal)}</span>
      </div>
      <div class="item-controles">
        <button class="btn-qtd" onclick="alterarQuantidade(${indice}, -1)">-</button>
        <span>${item.quantidade}</span>
        <button class="btn-qtd" onclick="alterarQuantidade(${indice}, 1)">+</button>
        <button class="btn-remover" onclick="removerItem(${indice})" title="Remover">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;

    carrinhoItens.appendChild(divItem);
  });

  carrinhoTotal.textContent = formatarMoeda(total);
  contadorCarrinho.textContent = totalUnidades;
}

function fecharModal() {
  modalPedido.classList.remove("aberto");
}

function irParaCarrinho() {
  fecharModal();
  carrinhoFundo.classList.add("aberto");
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Adicione pelo menos um hambúrguer antes de finalizar!");
    return;
  }

  alert("Pedido recebido com sucesso pela G2P Burguer & Co.! Bom apetite!");
  carrinho = [];
  atualizarCarrinho();
  carrinhoFundo.classList.remove("aberto");
}

btnAbrirCarrinho.addEventListener("click", function () {
  carrinhoFundo.classList.add("aberto");
});

btnFecharCarrinho.addEventListener("click", function () {
  carrinhoFundo.classList.remove("aberto");
});

modalPedido.addEventListener("click", function (evento) {
  if (evento.target === modalPedido) {
    fecharModal();
  }
});

carrinhoFundo.addEventListener("click", function (evento) {
  if (evento.target === carrinhoFundo) {
    carrinhoFundo.classList.remove("aberto");
  }
});

// 5. CONTROLES DE PLAY/PAUSE, ZOOM E ARRASTAR NO VÍDEO ("NOSSA INSPIRAÇÃO")
const videoBox = document.getElementById("videoHistoriaBox");
const videoHistoria = document.getElementById("videoHistoria");
const btnPlayPause = document.getElementById("btnPlayPause");
const iconePlayPause = document.getElementById("iconePlayPause");
const btnZoomMais = document.getElementById("btnZoomMais");
const btnZoomMenos = document.getElementById("btnZoomMenos");
const zoomNivel = document.getElementById("zoomNivel");
const videoControles = document.querySelector(".video-controles");

let escalaVideo = 1.0;
let posX = 0;
let posY = 0;
let estaArrastando = false;
let inicioX = 0;
let inicioY = 0;

function limitarDeslocamento() {
  const larguraBox = videoBox.clientWidth;
  const alturaBox = videoBox.clientHeight;
  const limiteX = Math.max(0, (larguraBox * (escalaVideo - 1)) / 2);
  const limiteY = Math.max(0, (alturaBox * (escalaVideo - 1)) / 2);

  posX = Math.max(-limiteX, Math.min(limiteX, posX));
  posY = Math.max(-limiteY, Math.min(limiteY, posY));
}

function atualizarTransformVideo() {
  limitarDeslocamento();
  videoHistoria.style.transform = `translate3d(${posX}px, ${posY}px, 0) scale(${escalaVideo})`;
  zoomNivel.textContent = escalaVideo.toFixed(1) + "x";
  videoBox.classList.toggle("pode-arrastar", escalaVideo > 1.0);
}

// Play / Pause (2 em 1)
btnPlayPause.addEventListener("click", function (e) {
  e.stopPropagation();
  if (videoHistoria.paused) {
    videoHistoria.play();
    iconePlayPause.className = "fa-solid fa-pause";
  } else {
    videoHistoria.pause();
    iconePlayPause.className = "fa-solid fa-play";
  }
});

// Zoom +
btnZoomMais.addEventListener("click", function (e) {
  e.stopPropagation();
  if (escalaVideo < 2.0) {
    escalaVideo = Math.round((escalaVideo + 0.2) * 10) / 10;
    atualizarTransformVideo();
  }
});

// Zoom -
btnZoomMenos.addEventListener("click", function (e) {
  e.stopPropagation();
  if (escalaVideo > 1.0) {
    escalaVideo = Math.round((escalaVideo - 0.2) * 10) / 10;
    atualizarTransformVideo();
  }
});

// Bloqueia propagação na barra de controles
videoControles.addEventListener("pointerdown", function (e) {
  e.stopPropagation();
});

// Arraste unificado (Mouse + Touch) com Pointer Capture
videoBox.addEventListener("pointerdown", function (e) {
  if (escalaVideo <= 1.0) return;
  e.preventDefault();
  estaArrastando = true;
  inicioX = e.clientX - posX;
  inicioY = e.clientY - posY;
  videoBox.classList.add("arrastando");
  videoBox.setPointerCapture(e.pointerId);
});

videoBox.addEventListener("pointermove", function (e) {
  if (!estaArrastando) return;
  posX = e.clientX - inicioX;
  posY = e.clientY - inicioY;
  atualizarTransformVideo();
});

function encerrarArraste(e) {
  if (!estaArrastando) return;
  estaArrastando = false;
  videoBox.classList.remove("arrastando");
  if (e && e.pointerId !== undefined && videoBox.hasPointerCapture(e.pointerId)) {
    videoBox.releasePointerCapture(e.pointerId);
  }
}

videoBox.addEventListener("pointerup", encerrarArraste);
videoBox.addEventListener("pointercancel", encerrarArraste);