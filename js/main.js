// ===== Contatos: preencha aqui (deixe "" para esconder) =====
const CONTATO = {
  whatsapp: "559491641654", // só números com DDI e DDD
  telefone: "(94) 9164-1654",
  email: "oliveirasantosregiane1997@gmail.com",
  linkedin: "", // URL completa, ex.: "https://www.linkedin.com/in/seu-perfil"
};

// Monta os botões de contato
const lista = document.getElementById("lista-contatos");
const itens = [
  CONTATO.whatsapp && { href: `https://wa.me/${CONTATO.whatsapp}`, texto: `WhatsApp ${CONTATO.telefone || ""}`.trim() },
  CONTATO.email && { href: `mailto:${CONTATO.email}`, texto: CONTATO.email },
  CONTATO.linkedin && { href: CONTATO.linkedin, texto: "LinkedIn" },
].filter(Boolean);
if (itens.length) {
  for (const i of itens) {
    const a = document.createElement("a");
    a.href = i.href;
    a.textContent = i.texto;
    if (i.href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    lista.appendChild(a);
  }
} else {
  lista.innerHTML = "<p>Meus contatos estão no currículo em PDF.</p>";
}

// Menu mobile
const botaoMenu = document.querySelector(".menu-btn");
const links = document.querySelector(".links");
botaoMenu.addEventListener("click", () => {
  const aberto = links.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});
links.addEventListener("click", (ev) => {
  if (ev.target.tagName === "A") {
    links.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  }
});

// Lightbox da galeria
const dialog = document.getElementById("lightbox");
const imgGrande = dialog.querySelector("img");
document.querySelectorAll(".galeria .abrir").forEach((b) => {
  b.addEventListener("click", () => {
    const img = b.querySelector("img");
    imgGrande.src = img.src;
    imgGrande.alt = img.alt;
    dialog.showModal();
  });
});
dialog.querySelector(".fechar").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (ev) => { if (ev.target === dialog) dialog.close(); });

// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Animações de entrada e contadores
const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
const alvos = document.querySelectorAll(".secao h2, .card, .linha-tempo > li, .galeria figure");
alvos.forEach((el) => el.classList.add("revelar"));

function contar(el) {
  const fim = parseFloat(el.dataset.contar);
  const sufixo = el.dataset.sufixo || "";
  const casas = String(el.dataset.contar).includes(".") ? 1 : 0;
  const inicio = performance.now();
  const passo = (t) => {
    const p = Math.min((t - inicio) / 1200, 1);
    const v = (fim * (1 - Math.pow(1 - p, 3))).toFixed(casas).replace(".", ",");
    el.textContent = v + sufixo;
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

if ("IntersectionObserver" in window && !reduzir) {
  const obs = new IntersectionObserver((entradas) => {
    for (const en of entradas) {
      if (!en.isIntersecting) continue;
      en.target.classList.add("visivel");
      if (en.target.dataset.contar) contar(en.target);
      obs.unobserve(en.target);
    }
  }, { threshold: 0.15 });
  alvos.forEach((el) => obs.observe(el));
  document.querySelectorAll("[data-contar]").forEach((el) => obs.observe(el));
} else {
  alvos.forEach((el) => el.classList.add("visivel"));
}
