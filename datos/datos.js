const DATA = {
  titular: "BY PALOMA CASTRO SpA",
  rut: "78.032.504-6",
  banco: "Banco de Chile",
  tipo: "Cuenta Corriente",
  numero: "00-240-31955-09",
  correo: "bypalomacastro@hotmail.com",
};

const fieldsOrder = [
  { key: "titular", label: "Titular", icon: bankUserSvg },
  { key: "rut", label: "RUT", icon: idSvg },
  { key: "banco", label: "Banco", icon: bankSvg },
  { key: "tipo", label: "Tipo", icon: cardSvg },
  { key: "numero", label: "Número", icon: numberSvg, monospace: true },
  { key: "correo", label: "Correo", icon: mailSvg },
];

const toastEl = document.getElementById("toast");
const fieldsList = document.getElementById("fields");
const copyAllBtn = document.getElementById("copyAll");
const shareBtn = document.getElementById("shareBtn");

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  // fallback
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } catch (e) {
  } finally {
    document.body.removeChild(ta);
  }
  return Promise.resolve();
}

function copiedAnimation(btn, label) {
  const svg = btn.querySelector("svg");
  const original = svg.innerHTML;
  svg.innerHTML = checkSvgInner;
  btn.setAttribute("aria-pressed", "true");
  setTimeout(() => {
    svg.innerHTML = original;
    btn.removeAttribute("aria-pressed");
  }, 2000);
}

function makeRipple(e, el) {
  const r = document.createElement("span");
  r.className = "ripple";
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 0.9;
  r.style.width = r.style.height = size + "px";
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  r.style.left = clientX - rect.left - size / 2 + "px";
  r.style.top = clientY - rect.top - size / 2 + "px";
  el.appendChild(r);
  setTimeout(() => r.remove(), 600);
}

function render() {
  fieldsList.innerHTML = "";
  for (const f of fieldsOrder) {
    const li = document.createElement("li");
    li.className = "field";

    const iconWrap = document.createElement("div");
    iconWrap.className = "icon";
    const box = document.createElement("div");
    box.className = "icon-box";
    box.innerHTML = f.icon();
    iconWrap.appendChild(box);
    iconWrap.setAttribute("aria-hidden", "true");

    const meta = document.createElement("div");
    meta.className = "meta";
    const label = document.createElement("div");
    label.className = "label";
    label.textContent = f.label;
    const value = document.createElement("div");
    value.className = "value" + (f.monospace ? " mono" : "");
    value.textContent = DATA[f.key];

    meta.appendChild(label);
    meta.appendChild(value);

    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.setAttribute("aria-label", `Copiar ${f.label}`);
    copyBtn.setAttribute("title", `Copiar ${f.label}`);
    copyBtn.setAttribute("tabindex", "0");
    copyBtn.innerHTML = clipboardSvgInner;
    copyBtn.addEventListener("click", async (ev) => {
      try {
        makeRipple(ev, copyBtn);
        await copyText(DATA[f.key]);
        if (navigator.vibrate) navigator.vibrate(10);
        copiedAnimation(copyBtn, f.label);
        const msg =
          f.key === "numero"
            ? "Número de cuenta copiado"
            : f.key === "correo"
              ? "Correo copiado"
              : `${f.label} copiado`;
        showToast(" " + msg, 1500);
      } catch (err) {
        showToast("No fue posible copiar", 1600);
      }
    });

    li.appendChild(iconWrap);
    li.appendChild(meta);
    li.appendChild(copyBtn);
    fieldsList.appendChild(li);
  }
}

async function copyAll() {
  const text = `${DATA.titular}\nRUT: ${DATA.rut}\nBanco: ${DATA.banco}\n${DATA.tipo}\nCuenta: ${DATA.numero}\nCorreo: ${DATA.correo}`;
  try {
    await copyText(text);
    if (navigator.vibrate) navigator.vibrate([30, 10]);
    showToast("Datos copiados", 1800);
  } catch (e) {
    showToast("No fue posible copiar", 1600);
  }
}

function setup() {
  render();
  // entrance: slight delay to let paint finish
  const mainCard = document.querySelector(".main-card");
  if (mainCard) {
    mainCard.style.opacity = 0;
    setTimeout(() => {
      mainCard.style.opacity = "";
      mainCard.classList.add("enter");
    }, 40);
  }

  copyAllBtn.addEventListener("click", (ev) => {
    makeRipple(ev, copyAllBtn);
    copyAll();
  });

  // share
  if (navigator.share) {
    shareBtn.hidden = false;
    shareBtn.addEventListener("click", async (ev) => {
      makeRipple(ev, shareBtn);
      const text = `${DATA.titular} — ${DATA.banco} — ${DATA.numero}`;
      try {
        await navigator.share({ title: "Datos — BY PALOMA CASTRO", text });
        showToast("Compartido", 1400);
      } catch (e) {}
    });
  }

  // back
  const back = document.getElementById("backBtn");
  if (back) {
    back.addEventListener("click", (e) => {
      e.preventDefault();
      // Use assign so it behaves like a direct navigation to the root index
      window.location.assign("/");
    });
  }

  // paid / whatsapp
  const paid = document.getElementById("paidBtn");
  if (paid)
    paid.addEventListener("click", () => {
      const msg = encodeURIComponent(
        "Hola Paloma 😊\n\nYa realicé la transferencia.\n\nAdjunto mi comprobante.",
      );
      window.location.href = `https://wa.me/56940400424?text=${msg}`;
    });
}

/* enhance toast content with icon */
function showToast(message, duration = 1800) {
  toastEl.innerHTML = "";
  const icon = document.createElement("div");
  icon.className = "icon-toast";
  icon.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`;
  const text = document.createElement("div");
  text.className = "toast-text";
  text.textContent = message;
  toastEl.appendChild(icon);
  toastEl.appendChild(text);
  toastEl.classList.add("show");
  clearTimeout(toastEl._timeout);
  toastEl._timeout = setTimeout(() => {
    toastEl.classList.remove("show");
  }, duration);
}

/* --- Inline SVGs and helpers --- */
function svg(tag, attrs, inner = "") {
  return `<svg ${Object.entries(attrs || {})
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ")}>${inner}</svg>`;
}

const clipboardSvgInner = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`;
// only the inner path(s) for the check icon (avoid nesting full <svg> inside existing svg)
const checkSvgInner = `<path d="M6 13l4 4 8-8"/>`;

function bankUserSvg() {
  return `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="var(--gold)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
}
function idSvg() {
  return `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="var(--gold)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h.01M7 12h10M7 16h6"/></svg>`;
}
function bankSvg() {
  return `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="var(--gold)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6"/><path d="M21 10v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6"/></svg>`;
}
function cardSvg() {
  return `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="var(--gold)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>`;
}
function numberSvg() {
  return `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="var(--gold)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M6 6v12M18 6v12"/></svg>`;
}
function mailSvg() {
  return `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="var(--gold)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l9 6 9-6"/><path d="M21 8v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8"/></svg>`;
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  try {
    setup();
  } catch (e) {
    console.error(e);
  }
});
