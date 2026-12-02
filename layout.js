// En-tête, pied de page et fenêtre "livre" communs à toutes les pages
const INSTA = "https://www.instagram.com/marielecuziat/";
const MARGUERETTE = "https://www.marguerette.com/";

const ICON_ANCHOR = `<svg viewBox="0 0 40 40" fill="none" stroke="#2E5BBA" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="7" r="3.5"/><path d="M20 10.5V34M12 16h16M6 24c1 6 7 10 14 10s13-4 14-10M6 24l-2.5 3M6 24l3.5 1.5M34 24l2.5 3M34 24l-3.5 1.5"/></svg>`;
const ICON_INSTA = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
const ICON_BOOK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 5c3-1.5 5.5-1.5 8 0v15c-2.5-1.5-5-1.5-8 0zM20 5c-3-1.5-5.5-1.5-8 0v15c2.5-1.5 5-1.5 8 0z"/></svg>`;

const page = document.body.dataset.page;
const cur = p => (p === page ? ' aria-current="page"' : "");

document.body.insertAdjacentHTML("afterbegin", `
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="index.html">${ICON_ANCHOR}<span><b>Marie Le Cuziat</b><i>autrice jeunesse</i></span></a>
    <button class="nav-toggle" aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <nav class="nav">
      <a href="index.html"${cur("home")}>Accueil</a>
      <a href="livres.html"${cur("livres")}>Mes livres</a>
      <a href="contact.html"${cur("contact")}>Qui suis-je ? · Contact</a>
      <a class="insta" href="${INSTA}" target="_blank" rel="noopener" aria-label="Instagram">${ICON_INSTA}</a>
    </nav>
  </div>
</header>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="site-footer">
  <div class="wrap">
    <div>
      <a class="logo" href="index.html"><span><b>Marie Le Cuziat</b><i>autrice jeunesse</i></span></a>
      <p style="opacity:.8;max-width:34ch;margin-top:14px">Des albums et des romans pour les enfants, écrits en Bretagne, entre deux marées.</p>
    </div>
    <div>
      <h4>Le site</h4>
      <ul><li><a href="index.html">Accueil</a></li><li><a href="livres.html">Mes livres</a></li><li><a href="contact.html">Qui suis-je ? · Contact</a></li></ul>
    </div>
    <div>
      <h4>Ailleurs</h4>
      <ul>
        <li><a href="${INSTA}" target="_blank" rel="noopener">Instagram @marielecuziat</a></li>
        <li><a href="${MARGUERETTE}" target="_blank" rel="noopener">Éditions Marguerette</a></li>
        <li><a href="https://www.editionscepages.fr/" target="_blank" rel="noopener">Éditions Cépages</a></li>
        <li><a href="https://www.editions400coups.com/" target="_blank" rel="noopener">Éditions Les 400 coups</a></li>
      </ul>
    </div>
    <p class="copy">© Marie Le Cuziat ${new Date().getFullYear()} · Portraits : Helena Frank · Textes et images non libres de droits.</p>
  </div>
</footer>
<dialog id="book-dialog" aria-label="Détail du livre">
  <button class="dlg__close" data-close aria-label="Fermer">×</button>
  <div class="dlg__body"></div>
</dialog>`);

// apparition douce au scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
window.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".reveal").forEach(el => io.observe(el)));
