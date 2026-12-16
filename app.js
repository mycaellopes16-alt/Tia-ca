"use strict";

/* ===== CONFIGURAÇÃO: edite somente esta parte ===== */

// WhatsApp da empresa: código do país + DDD + número, só dígitos. Exemplo: "5511999999999"
const WHATSAPP_NUMBER = "5516992895721";

// Instagram da marca, sem o @ (troque pelo perfil real)
const INSTAGRAM_USER = "mmcpersonalizados";

const CATEGORIES = ["Personalizados digitais", "Arquivos em PDF", "Materiais personalizados", "Produtos digitais e criativos"];

// Produtos de exemplo: troque pelos reais.
// price: valor em reais (ex.: 29.9) ou null para "Sob consulta".
// img: opcional, nome de uma foto na mesma pasta do site (ex.: "caneca.jpg"). Sem img, aparece o emoji.
const PRODUCTS = [
  { name: "Convite digital animado", category: CATEGORIES[0], desc: "Convite personalizado para enviar por WhatsApp e redes sociais.", price: 35, emoji: "💌" },
  { name: "Cartão de agradecimento digital", category: CATEGORIES[0], desc: "Arte personalizada para agradecer com carinho.", price: 15, emoji: "💜" },
  { name: "Kit de artes para redes sociais", category: CATEGORIES[0], desc: "Posts e capas na identidade do seu negócio.", price: 89.9, emoji: "📱" },
  { name: "Planner semanal em PDF", category: CATEGORIES[1], desc: "Organize a semana com layout personalizado.", price: 24.9, emoji: "📅" },
  { name: "Checklist e organizador em PDF", category: CATEGORIES[1], desc: "Listas prontas para imprimir ou usar no celular.", price: 14.9, emoji: "✅" },
  { name: "Caderno de atividades em PDF", category: CATEGORIES[1], desc: "Atividades criativas para imprimir e aproveitar.", price: 29.9, emoji: "🧩" },
  { name: "Caneca personalizada", category: CATEGORIES[2], desc: "Uma ideia especial para presentear.", price: 39.9, emoji: "☕" },
  { name: "Caderno personalizado", category: CATEGORIES[2], desc: "Capa com nome, tema e a sua identidade.", price: 54.9, emoji: "📓" },
  { name: "Topo de bolo e lembrancinhas", category: CATEGORIES[2], desc: "Detalhes personalizados para a sua comemoração.", price: null, emoji: "🎂" },
  { name: "Logotipo e identidade visual", category: CATEGORIES[3], desc: "Marca profissional para o seu projeto.", price: null, emoji: "🎨" },
  { name: "Etiquetas e rótulos", category: CATEGORIES[3], desc: "Etiquetas personalizadas para produtos e embalagens.", price: 19.9, emoji: "🏷️" },
  { name: "Apresentação e e-book", category: CATEGORIES[3], desc: "Layout profissional para slides e materiais digitais.", price: null, emoji: "📖" }
];

// Mensagens automáticas do WhatsApp
const MSG = {
  geral: "Olá! Conheci o site da MMC Personalizados e gostaria de mais informações.",
  pedido: "Olá! Gostaria de fazer um pedido na MMC Personalizados.",
  equipe: "Olá! Gostaria de falar com a equipe da MMC Personalizados.",
  orcamento: "Olá! Gostaria de solicitar um orçamento na MMC Personalizados.",
  produto: (p) => "Olá! Quero este produto da MMC Personalizados: " + p.name + " (" + p.category + "). Pode me passar mais informações?",
  orcProduto: (p) => "Olá! Gostaria de solicitar um orçamento de: " + p.name + " (" + p.category + ")."
};

/* ================================================== */

const $ = (id) => document.getElementById(id);
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const money = (n) => (n == null ? "Sob consulta" : n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));

// Só dígitos, formato brasileiro (55 + DDD + número = 12 ou 13 dígitos)
const digits = String(WHATSAPP_NUMBER).replace(/\D/g, "");
if (!/^\d{12,13}$/.test(digits)) console.error("MMC: WHATSAPP_NUMBER inválido. Use código do país + DDD + número.");
if (digits === "5511999999999") console.warn("MMC: troque WHATSAPP_NUMBER pelo número real da empresa.");
const wa = (msg) => "https://wa.me/" + digits + "?text=" + encodeURIComponent(msg);
const igUser = /^[\w.]{1,30}$/.test(INSTAGRAM_USER) ? INSTAGRAM_USER : "";

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text; // textContent nunca interpreta HTML
  return n;
}
function waLink(text, cls, msg) {
  const a = el("a", cls, text);
  a.href = wa(msg); a.target = "_blank"; a.rel = "noopener noreferrer";
  return a;
}

function card(p) {
  const art = el("div", "card-art");
  if (p.img && /^[\w.-]+\.(jpe?g|png|webp)$/i.test(p.img)) {
    const img = el("img");
    img.src = p.img; img.alt = p.name; img.loading = "lazy";
    art.append(img);
  } else {
    art.textContent = p.emoji || "🎁";
    art.setAttribute("aria-hidden", "true");
  }
  const body = el("div", "card-body");
  body.append(el("span", "category", p.category), el("h3", null, p.name), el("p", null, p.desc), el("div", "price", money(p.price)),
    waLink("Quero este produto", "btn", MSG.produto(p)), waLink("Solicitar orçamento", "quote", MSG.orcProduto(p)));
  const article = el("article", "card");
  article.append(art, body);
  return article;
}

let current = "Todos";
function render() {
  const q = norm($("search").value);
  const items = PRODUCTS.filter((p) => (current === "Todos" || p.category === current) && norm(p.name + " " + p.desc + " " + p.category).includes(q));
  $("products").replaceChildren(...items.map(card));
  $("count").textContent = items.length
    ? items.length + (items.length === 1 ? " item encontrado" : " itens encontrados")
    : "Nenhum item encontrado. Tente outra busca ou fale com a equipe pelo WhatsApp.";
}

// Filtros por categoria
["Todos", ...CATEGORIES].forEach((c) => {
  const b = el("button", "cat", c);
  b.type = "button";
  b.setAttribute("aria-pressed", String(c === current));
  b.addEventListener("click", () => {
    current = c;
    document.querySelectorAll(".cat").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
  });
  $("chips").append(b);
});
$("search").addEventListener("input", render);

// Botões fixos de WhatsApp e Instagram
document.querySelectorAll("[data-wa]").forEach((a) => { a.href = wa(MSG[a.dataset.wa] || MSG.geral); });
document.querySelectorAll("[data-ig]").forEach((a) => {
  if (igUser) a.href = "https://www.instagram.com/" + igUser + "/"; else a.hidden = true;
});
$("year").textContent = new Date().getFullYear();

// Menu do celular
const menu = $("menu"), btn = $("menuBtn");
const setMenu = (open) => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

render();
