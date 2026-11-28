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

// 2. CARROSSEL "OS FAVORITOS DA CASA"
const cards = document.querySelectorAll(".burger-card");
const bolinhas = document.querySelectorAll(".bolinha");
const btnAnterior = document.getElementById("btnAnterior");
const btnProximo = document.getElementById("btnProximo");
let slideAtual = 0;

function mostrarSlide(indice) {
  if (indice < 0) {
    slideAtual = cards.length - 1;
  } else if (indice >= cards.length) {
    slideAtual = 0;
  } else {
    slideAtual = indice;
  }

  cards.forEach(function (card) {
    card.classList.remove("ativo");
  });
  bolinhas.forEach(function (bolinha) {
    bolinha.classList.remove("ativa");
  });

  cards[slideAtual].classList.add("ativo");
  bolinhas[slideAtual].classList.add("ativa");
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

// 3. CARRINHO DE COMPRAS E MODAL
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
  // Verifica se o lanche já está no carrinho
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