# 🍔 G2P Burguer & Co. — Landing Page

Landing page institucional e interativa desenvolvida para a **G2P Burguer & Co.**, uma hamburgueria artesanal fictícia criada como Projeto Integrador do curso de **Tecnologia em Sistemas para Internet (Senac Santo Amaro)**.

🔗 **Acesse o projeto online:** [g2p-burguer.github.io/g2p-burguer](https://g2p-burguer.github.io/g2p-burguer/)  
📋 **Cardápio Interativo (Figma):** [Visualizar Cardápio](https://www.figma.com/proto/SQloJFtpzJqTohIiZYxkb0/Projeto-Integrador---Wireframe-Completo?node-id=2592-157&p=f&t=A0oQYSJdMK4Ltswz-1&scaling=scale-down-width&content-scaling=fixed&page-id=2592%3A156&starting-point-node-id=2592%3A157&hide-ui=1)

---

## ✨ Funcionalidades

- **Hero Section com Vídeo em Fullscreen:** Apresentação visual com vídeo ambiente em loop, contraste tipográfico e chamadas diretas para os favoritos e o cardápio.
- **Nossa Inspiração & Vídeo Interativo:** Player customizado com controles internos de **Play/Pause**, **Zoom (`1.0x` a `2.0x`)** e arraste livre (**Pan**) via mouse ou toque para explorar detalhes do preparo, acompanhado dos 3 pilares artesanais (*O Blend*, *O Pão* e *Os Molhos*).
- **Carrossel "Os Favoritos da Casa":** Seleção interativa dos hambúrgueres assinatura com destaque dinâmico no desktop e navegação fluida por deslize (*touch swipe*) no mobile.
- **Gaveta de Carrinho de Compras:** Adição de itens com modal de confirmação, controle de quantidades, cálculo automático de subtotal em tempo real e simulação de finalização de pedido.
- **Stories "Nosso Espaço":** Galeria estilo *Stories* com barras de progresso automáticas, clique nas laterais (voltar/avançar) e arraste horizontal interativo tanto no desktop quanto no mobile.
- **Contato & Localização Integrada:** Rodapé responsivo com links de navegação, canais de atendimento e mapa interativo incorporado via Google Maps.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estruturação semântica e acessibilidade (`aria-label`).
- **CSS3** — Layout responsivo com Flexbox, animações suaves, `scroll-snap` para mobile e paleta identitária (*Preto Carvão `#1A1A1A`*, *Bege Linho `#F9F6F0`* e *Dourado Brasa `#E0A96D`*).
- **JavaScript (Vanilla ES6+)** — Manipulação do DOM, Pointer Events unificados (mouse + touch), gerenciamento de estado do carrinho e controle de mídia.
- **Figma** — Prototipação do wireframe completo e apresentação do cardápio digital.
- **Font Awesome & Google Maps Embed** — Iconografia e geolocalização.

---

## 📂 Estrutura de Pastas

```text
g2p-burguer/
├── css/
│   └── style.css        # Estilização global, componentes e responsividade
├── images/              # Logotipos, fotos dos hambúrgueres, pilares e ambiente
├── js/
│   └── script.js        # Carrosséis, stories, zoom/pan no vídeo e carrinho
├── videos/              # Vídeos da Hero e da seção Nossa Inspiração
├── index.html           # Página principal da landing page
└── README.md            # Documentação do projeto