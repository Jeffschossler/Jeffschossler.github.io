// =========================================================
// NÚMERO DO WHATSAPP (troque pelo número real, com DDI e DDD)
// =========================================================
const WHATSAPP = "5500000000000";

// =========================================================
// ITENS DO CARDÁPIO
// Para adicionar um produto, basta copiar um bloco { ... } e mudar os dados.
// =========================================================
const produtos = [
  { nome: "Brasa Clássico", descricao: "Blend 180g, queijo cheddar, alface, tomate e molho da casa.", preco: 32.9, categoria: "burger", emoji: "🍔" },
  { nome: "Brasa Bacon", descricao: "Blend 180g, cheddar, bacon crocante e cebola caramelizada.", preco: 38.9, categoria: "burger", emoji: "🥓" },
  { nome: "Duplo Smash", descricao: "Dois smash de 90g, queijo prato duplo e picles.", preco: 36.9, categoria: "burger", emoji: "🍔" },
  { nome: "Chicken Crispy", descricao: "Frango empanado, maionese de ervas e salada.", preco: 29.9, categoria: "burger", emoji: "🍗" },
  { nome: "Veggie", descricao: "Hambúrguer de grão-de-bico, queijo e rúcula.", preco: 30.9, categoria: "burger", emoji: "🥬" },
  { nome: "Batata Rústica", descricao: "Porção de batata com alecrim e páprica. Serve 2.", preco: 22.9, categoria: "porcao", emoji: "🍟" },
  { nome: "Onion Rings", descricao: "Anéis de cebola empanados com molho barbecue.", preco: 24.9, categoria: "porcao", emoji: "🧅" },
  { nome: "Refrigerante lata", descricao: "350ml. Consulte os sabores.", preco: 6.5, categoria: "bebida", emoji: "🥤" },
  { nome: "Suco natural", descricao: "500ml. Laranja, limão ou maracujá.", preco: 9.9, categoria: "bebida", emoji: "🍹" },
  { nome: "Milkshake", descricao: "400ml. Chocolate, morango ou ovomaltine.", preco: 18.9, categoria: "bebida", emoji: "🥛" },
];

// =========================================================
// FUNÇÕES
// =========================================================

// Formata número para dinheiro brasileiro: 32.9 -> "R$ 32,90"
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Cria o link do WhatsApp com a mensagem do pedido já escrita
function linkPedido(produto) {
  const mensagem = `Olá! Quero pedir: ${produto.nome} (${formatarPreco(produto.preco)})`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

// Mostra os produtos na tela, filtrando pela categoria escolhida
function mostrarCardapio(categoria) {
  const menu = document.getElementById("menu");

  const lista = categoria === "todos"
    ? produtos
    : produtos.filter((p) => p.categoria === categoria);

  // Monta o HTML de cada produto e junta tudo
  menu.innerHTML = lista.map((p) => `
    <article class="item">
      <div class="item__emoji">${p.emoji}</div>
      <div class="item__body">
        <h3>${p.nome}</h3>
        <p>${p.descricao}</p>
        <div class="item__footer">
          <span class="item__price">${formatarPreco(p.preco)}</span>
          <a href="${linkPedido(p)}" class="btn btn--small" target="_blank" rel="noopener">Pedir</a>
        </div>
      </div>
    </article>
  `).join("");
}

// =========================================================
// EVENTOS DOS BOTÕES DE FILTRO
// =========================================================
document.querySelectorAll(".filter").forEach((botao) => {
  botao.addEventListener("click", () => {
    // Tira o "active" de todos e coloca só no botão clicado
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    botao.classList.add("active");

    mostrarCardapio(botao.dataset.categoria);
  });
});

// Mostra todos os produtos quando a página abre
mostrarCardapio("todos");
