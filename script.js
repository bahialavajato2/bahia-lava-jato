/* ============ Lava Rápido do Lek — configurações e comportamento ============ */

/* >>> TROQUE PELO SEU NÚMERO REAL: 55 + DDD + número, só dígitos. Ex.: 5519991234567 <<< */
const WHATSAPP_NUMBER = "5511999999999";

const BUSINESS_NAME = "Lava Rápido do Lek";

/* Serviços e preços: edite aqui. */
const SERVICES = [
  {
    nome: "Ducha Simples",
    preco: "25,00",
    descricao: "Uma lavagem externa para manter seu veículo limpo e bem cuidado.",
    inclui: ["Lavagem externa", "Enxágue", "Secagem"],
    botao: "Agendar ducha"
  },
  {
    nome: "Lavagem Completa",
    preco: "45,00",
    descricao: "Um cuidado completo para deixar seu veículo limpo por dentro e por fora.",
    inclui: ["Lavagem externa", "Aspiração interna", "Limpeza do painel e portas", "Limpeza dos vidros", "Limpeza dos pneus", "Aplicação de pretinho"],
    botao: "Agendar completa",
    destaque: "Mais escolhido" // apague esta linha para remover o selo
  },
  {
    nome: "Lavagem Detalhada",
    preco: "60,00",
    descricao: "Uma limpeza mais cuidadosa, com atenção especial aos cantos e acabamentos.",
    inclui: ["Todos os itens da lavagem completa", "Limpeza detalhada de cantos e frestas", "Atenção aos acabamentos internos", "Acabamento externo caprichado"],
    botao: "Agendar detalhada"
  }
];

/* Galeria: para usar fotos reais, coloque os arquivos em assets/images/ e troque os nomes aqui. */
const GALLERY = [
  "assets/images/galeria-1.svg",
  "assets/images/galeria-2.svg",
  "assets/images/galeria-3.svg",
  "assets/images/galeria-4.svg",
  "assets/images/galeria-5.svg",
  "assets/images/galeria-6.svg"
];

/* Mensagens do WhatsApp */
const MSG_GERAL = `Olá! Vim pelo site do ${BUSINESS_NAME} e gostaria de agendar um horário. Quais horários estão disponíveis?`;
const msgServico = (s) =>
  `Olá! Vim pelo site do ${BUSINESS_NAME} e gostaria de agendar uma ${s.nome} de R$ ${s.preco}. Quais horários estão disponíveis?`;

const whatsappLink = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

/* ---------- Cards de serviço ---------- */
const cards = document.getElementById("cards");
SERVICES.forEach((s) => {
  const el = document.createElement("article");
  el.className = "card" + (s.destaque ? " card--featured" : "");
  el.innerHTML = `
    ${s.destaque ? `<span class="card__badge">${s.destaque}</span>` : ""}
    <h3>${s.nome}</h3>
    <div class="card__price"><small>R$</small>${s.preco}</div>
    <p class="card__desc">${s.descricao}</p>
    <ul>${s.inclui.map((i) => `<li>${i}</li>`).join("")}</ul>
    <a class="btn btn--wa" href="${whatsappLink(msgServico(s))}" target="_blank" rel="noopener">${s.botao}</a>`;
  cards.appendChild(el);
});

/* ---------- Galeria ---------- */
const gallery = document.getElementById("gallery");
GALLERY.forEach((src, i) => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = `Foto ${i + 1} de lavagem automotiva`;
  img.loading = "lazy";
  img.width = 400;
  img.height = 300;
  gallery.appendChild(img);
});

/* ---------- Botões gerais de WhatsApp ---------- */
document.querySelectorAll("[data-whatsapp]").forEach((a) => {
  a.href = whatsappLink(MSG_GERAL);
  a.target = "_blank";
  a.rel = "noopener";
});

/* ---------- Menu mobile ---------- */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

/* ---------- Ano do rodapé ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
