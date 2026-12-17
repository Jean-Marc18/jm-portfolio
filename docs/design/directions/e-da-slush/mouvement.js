// Direction E : le mouvement, dans la manière de Slush (étude du 17/12/2026, direction.md), recodé.
// GSAP 3.15.1 (ScrollTrigger, SplitText, CustomEase) et Lenis 1.3.31, chargés par la page.
(() => {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create("net", "0.65, 0.05, 0, 1");
  CustomEase.create("ressort", "M0,0 L0.076,0.5737 L0.1187,0.8382 L0.1419,0.9463 L0.1654,1.0292 L0.1897,1.0886 L0.2153,1.1258 L0.2448,1.1424 L0.2786,1.1366 L0.3101,1.1165 L0.3862,1.0507 L0.4699,0.9995 L0.5877,0.9842 L0.8126,1.0011 L1,1");
  gsap.defaults({ ease: "net", duration: 0.525 });

  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Dans la carte du carrousel, la page suivante se montre posée : ni entrée, ni boucle, ni défilement doux
  const enCarte = self !== top;
  const page = document.querySelector(".page");
  const PALETTE = ["#4da2ff", "#ffd731", "#e9ccff", "#55db9c", "#fb4903", "#5c4ade"];
  let lenis = null;

  // Défilement doux
  if (!calme && !enCarte && window.Lenis) {
    lenis = new Lenis({ lerp: 0.12, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Bande du haut : défile, change de sens avec le défilement
  document.querySelectorAll(".bande").forEach((bande) => {
    const piste = bande.querySelector(".bande-piste");
    bande.appendChild(piste.cloneNode(true)).setAttribute("aria-hidden", "true");
    if (calme || enCarte) return;
    const boucle = gsap.to(bande.querySelectorAll(".bande-piste"), { xPercent: -100, repeat: -1, duration: 22, ease: "none" });
    ScrollTrigger.create({ onUpdate: (s) => boucle.timeScale(s.direction) });
  });

  // Pied de page : la bande de tuiles
  document.querySelectorAll(".tuiles").forEach((rang) => {
    rang.innerHTML += rang.innerHTML;
    rang.querySelectorAll("span").forEach((t, i) => { t.style.background = PALETTE[i % PALETTE.length]; if (PALETTE[i % PALETTE.length] === "#5c4ade") t.style.color = "#fff"; if (i >= rang.children.length / 2) t.setAttribute("aria-hidden", "true"); });
    if (calme || enCarte) return;
    const boucle = gsap.to(rang, { xPercent: -50, repeat: -1, duration: 28, ease: "none" });
    ScrollTrigger.create({ trigger: rang, start: "top bottom", end: "bottom top", onUpdate: (s) => boucle.timeScale(s.direction) });
  });

  // Navigation : les pastilles s'escamotent en descendant, reviennent en remontant
  const items = document.querySelectorAll(".nav-liste li:not(.reste)");
  let dernier = 0, cache = false;
  if (!calme && !enCarte) {
    addEventListener("scroll", () => {
      const y = scrollY;
      if (Math.abs(y - dernier) < 10) return;
      const bas = y > dernier && y > 60;
      dernier = y;
      if (bas !== cache) {
        cache = bas;
        gsap.to(items, { yPercent: bas ? -300 : 0, duration: 0.75, ease: "ressort", stagger: { each: 0.03, from: bas ? "start" : "end" } });
      }
    }, { passive: true });
  }

  // Le nom de l'accueil : chaque lettre roule depuis le bas, comme une machine à sous
  function lettres() {
    const nom = document.querySelector(".nom");
    if (!nom) return [];
    nom.setAttribute("aria-label", nom.textContent.replace(/\s+/g, " ").trim());
    const piles = [];
    nom.querySelectorAll(".ligne").forEach((ligne) => {
      const texte = ligne.textContent;
      ligne.textContent = "";
      ligne.setAttribute("aria-hidden", "true");
      for (const c of texte) {
        const l = document.createElement("span");
        l.className = "lettre";
        l.innerHTML = `<span class="lettre-pile"><span>&nbsp;</span><span>${c === " " ? "&nbsp;" : c}</span></span>`;
        ligne.appendChild(l);
        piles.push(l.firstChild);
      }
    });
    return piles;
  }

  // Le chargement de la page
  function chargement(delai = 0.1) {
    const tl = gsap.timeline({ delay: delai, defaults: { ease: "ressort" } });
    gsap.set(".contenu-entree", { opacity: 1 });
    if (calme) return tl;
    const piles = lettres();
    if (piles.length) {
      gsap.set(piles, { yPercent: 0 });
      tl.to(piles, { yPercent: -50, duration: 1.1, stagger: { each: 0.05, from: "start" } }, 0);
    }
    const titre = document.querySelector("[data-titre-entree]");
    if (titre) {
      const s = SplitText.create(titre, { type: "chars", charsClass: "car" });
      tl.fromTo(s.chars, { x: "-0.25em", autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.65, stagger: { each: 0.015, from: "end" } }, 0);
    }
    const montes = document.querySelectorAll("[data-monte]");
    if (montes.length) tl.fromTo(montes, { y: "3em", autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1 }, piles.length ? 0.6 : 0.4);
    return tl;
  }

  // Les apparitions au défilement. En arrivant par le carrousel, ce qui est déjà à l'écran
  // reste tel que la carte l'a montré : le rejouer ferait sauter la page.
  function apparitions(arrivee = false) {
    if (calme) return;
    const vu = (el) => arrivee && el.getBoundingClientRect().top < innerHeight;
    document.querySelectorAll("[data-titre-3d]").forEach((t) => {
      if (vu(t)) return;
      const s = SplitText.create(t, { type: "lines", linesClass: "ligne-3d" });
      gsap.set(s.lines, { transformPerspective: 1000, z: "5em", rotateY: -45, autoAlpha: 0 });
      ScrollTrigger.create({ trigger: t, start: "top 85%", once: true, onEnter: () => gsap.to(s.lines, { z: 0, rotateY: 0, autoAlpha: 1, duration: 0.85, ease: "ressort", stagger: 0.15 }) });
    });
    document.querySelectorAll("[data-incline]").forEach((t) => {
      if (vu(t)) return;
      const s = SplitText.create(t, { type: "words, chars", charsClass: "car" });
      gsap.set(s.chars, { x: "-0.25em", autoAlpha: 0 });
      ScrollTrigger.create({ trigger: t, start: "top 85%", once: true, onEnter: () => gsap.to(s.chars, { x: 0, autoAlpha: 1, duration: 0.65, ease: "ressort", stagger: { each: 0.015, from: "end" } }) });
    });
    document.querySelectorAll("[data-cartes]").forEach((groupe) => {
      if (vu(groupe)) return;
      const cartes = groupe.querySelectorAll("[data-carte]");
      gsap.set(cartes, { transformPerspective: 1200, x: "5em", z: "20em", rotateY: -30, scale: 0.75, autoAlpha: 0 });
      ScrollTrigger.create({ trigger: groupe, start: "top 85%", once: true, onEnter: () => gsap.to(cartes, { x: 0, z: 0, rotateY: 0, scale: 1, autoAlpha: 1, duration: 0.85, ease: "ressort", stagger: { amount: 0.2 } }) });
    });
    document.querySelectorAll("[data-lignes]").forEach((liste) => {
      if (vu(liste)) return;
      const lignes = liste.children;
      gsap.set(lignes, { y: "1.5em", autoAlpha: 0 });
      ScrollTrigger.create({ trigger: liste, start: "top 85%", once: true, onEnter: () => gsap.to(lignes, { y: 0, autoAlpha: 1, duration: 0.85, ease: "ressort", stagger: 0.08 }) });
    });
    document.querySelectorAll("[data-parallaxe]").forEach((el) => {
      gsap.fromTo(el, { yPercent: 8 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }

  // Au survol d'une ligne de projet, sa capture sort et suit le curseur
  function apercus() {
    if (calme || enCarte || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.querySelectorAll(".liste").forEach((liste) => liste.classList.add("suit"));
    document.querySelectorAll(".ligne-projet a").forEach((lien) => {
      const apercu = lien.querySelector(".apercu");
      if (!apercu) return;
      gsap.set(apercu, { yPercent: -100 });
      const place = (e) => { const r = lien.getBoundingClientRect(); return [gsap.utils.clamp(0, r.width - apercu.offsetWidth, e.clientX - r.left + 28), -6]; };
      const versX = gsap.quickTo(apercu, "x", { duration: 0.6, ease: "power3" });
      const versY = gsap.quickTo(apercu, "y", { duration: 0.6, ease: "power3" });
      lien.addEventListener("pointerenter", (e) => { const [x, y] = place(e); gsap.set(apercu, { x, y }); });
      lien.addEventListener("pointermove", (e) => { const [x, y] = place(e); versX(x); versY(y); });
    });
  }
  apercus();

  // La transition de page, comme chez Slush : la page devient une carte et recule, la page
  // suivante, la vraie, arrive dans le carrousel par la droite, puis reprend tout l'écran.
  // Rien ne s'intercale entre les deux. La page suivante se charge dans la carte (une iframe)
  // dès le survol du lien ; à la fin, le navigateur ouvre cette même page, déjà à l'écran.
  const scene = document.createElement("div");
  scene.className = "scene";
  document.body.appendChild(scene);
  let suivante = null;

  // Les places du carrousel : au centre, sur les côtés, hors de l'écran
  const PLACES = {
    centre: { xPercent: 0, rotateY: 0, z: "-85vw" },
    droite: { xPercent: 100, rotateY: -22.5, z: "-85vw" },
    gauche: { xPercent: -100, rotateY: 22.5, z: "-85vw" },
    horsDroite: { xPercent: 200, rotateY: -45, z: "-50vw" },
    horsGauche: { xPercent: -200, rotateY: 45, z: "-50vw" },
  };

  function preparer(url) {
    if (suivante?.url === url) return suivante;
    suivante?.carte.remove();
    const carte = document.createElement("div");
    carte.className = "panneau carte-suivante";
    const vue = document.createElement("iframe");
    vue.src = url;
    vue.tabIndex = -1;
    vue.title = "Page suivante";
    vue.setAttribute("aria-hidden", "true");
    carte.appendChild(vue);
    scene.appendChild(carte);
    gsap.set(scene, { display: "block", visibility: "hidden" });
    gsap.set(carte, { transformPerspective: 1000, borderRadius: "2em", ...PLACES.horsDroite });
    // Chargée, puis un temps pour ses polices et sa mise en page ; 2,5 s au plus
    const prete = new Promise((ok) => {
      vue.addEventListener("load", () => setTimeout(ok, 150), { once: true });
      setTimeout(ok, 2500);
    });
    suivante = { url, carte, prete, ok: false };
    prete.then(() => { if (suivante?.carte === carte) suivante.ok = true; });
    return suivante;
  }

  function encadrer() {
    const cadre = document.createElement("div");
    const y = scrollY;
    gsap.set(cadre, { position: "fixed", inset: 0, zIndex: 41, overflow: "hidden", clipPath: "inset(0px round 0em)", transformPerspective: 1000, background: "#000" });
    page.parentNode.insertBefore(cadre, page);
    cadre.appendChild(page);
    gsap.set(page, { position: "absolute", left: 0, right: 0, top: -y });
    return cadre;
  }

  function partir(url) {
    if (calme) { gsap.to(page, { autoAlpha: 0, duration: 0.3, onComplete: () => { location.href = url; } }); return; }
    lenis?.stop();
    const prochaine = preparer(url);
    const cadre = encadrer();
    gsap.set(scene, { visibility: "visible", zIndex: 42 });
    gsap.to(".nav", { yPercent: -160, duration: 0.4, ease: "net" });
    const tl = gsap.timeline({ defaults: { ease: "net" }, onComplete: () => {
      try { sessionStorage.setItem("arrivee", "1"); } catch (e) {}
      location.href = url;
    } });
    tl.to(cadre, { z: "-85vw", clipPath: "inset(0px round 2em)", duration: 0.5 }, 0)
      // La carte suivante n'entre qu'une fois sa page prête
      .addPause(0.1, () => (prochaine.ok ? tl.play() : prochaine.prete.then(() => tl.play())))
      .to(prochaine.carte, { ...PLACES.droite, duration: 0.5 }, 0.1)
      .to(cadre, { ...PLACES.gauche, duration: 0.55 }, 0.45)
      .to(prochaine.carte, { ...PLACES.centre, duration: 0.55 }, 0.45)
      .to(cadre, { ...PLACES.horsGauche, duration: 0.5 }, 0.9)
      .to(prochaine.carte, { z: 0, borderRadius: 0, duration: 0.55 }, 0.9);
  }

  // Retour arrière : une page restaurée depuis le cache garderait l'état de fin du départ
  addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });

  if (!enCarte && !calme) {
    const lien = (e) => e.target.closest?.("a[data-transition]");
    document.addEventListener("pointerover", (e) => { const a = lien(e); if (a) preparer(a.getAttribute("href")); });
    document.addEventListener("focusin", (e) => { const a = lien(e); if (a) preparer(a.getAttribute("href")); });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-transition]");
    if (!a || enCarte || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    partir(a.getAttribute("href"));
  });

  // Départ : attendre les polices, puis jouer l'entrée
  let arrivee = false;
  if (!enCarte) try { arrivee = !!sessionStorage.getItem("arrivee"); sessionStorage.removeItem("arrivee"); } catch (e) {}
  const polices = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, arrivee ? 0 : 700))]);
  polices.then(() => {
    gsap.set(page, { visibility: "visible" });
    if (enCarte) { gsap.set(".contenu-entree", { opacity: 1 }); return; }
    if (arrivee && !calme) {
      // La page est déjà à l'écran, telle que la carte l'a montrée : seule la navigation tombe
      gsap.set(".contenu-entree", { opacity: 1 });
      document.documentElement.classList.remove("arrivee");
      gsap.to(".nav", { y: 0, yPercent: 0, duration: 0.8, ease: "net" });
      apparitions(true);
      return;
    }
    window.scrollTo(0, 0);
    gsap.to(".nav", { y: 0, yPercent: 0, duration: calme ? 0 : 0.8, delay: calme ? 0 : 0.35, ease: "net" });
    chargement();
    apparitions();
  });
})();
