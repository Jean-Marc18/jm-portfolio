// Direction E : le mouvement, dans la manière de Slush (étude du 17/12/2026, direction.md), recodé.
// GSAP 3.15.1 (ScrollTrigger, SplitText, CustomEase) et Lenis 1.3.31, chargés par la page.
(() => {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create("net", "0.65, 0.05, 0, 1");
  CustomEase.create("ressort", "M0,0 L0.076,0.5737 L0.1187,0.8382 L0.1419,0.9463 L0.1654,1.0292 L0.1897,1.0886 L0.2153,1.1258 L0.2448,1.1424 L0.2786,1.1366 L0.3101,1.1165 L0.3862,1.0507 L0.4699,0.9995 L0.5877,0.9842 L0.8126,1.0011 L1,1");
  gsap.defaults({ ease: "net", duration: 0.525 });

  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.querySelector(".page");
  const PALETTE = ["#4da2ff", "#ffd731", "#e9ccff", "#55db9c", "#fb4903", "#5c4ade"];
  let lenis = null;

  // Défilement doux
  if (!calme && window.Lenis) {
    lenis = new Lenis({ lerp: 0.12, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Bande du haut : défile, change de sens avec le défilement
  document.querySelectorAll(".bande").forEach((bande) => {
    const piste = bande.querySelector(".bande-piste");
    bande.appendChild(piste.cloneNode(true)).setAttribute("aria-hidden", "true");
    if (calme) return;
    const boucle = gsap.to(bande.querySelectorAll(".bande-piste"), { xPercent: -100, repeat: -1, duration: 22, ease: "none" });
    ScrollTrigger.create({ onUpdate: (s) => boucle.timeScale(s.direction) });
  });

  // Pied de page : la bande de tuiles
  document.querySelectorAll(".tuiles").forEach((rang) => {
    rang.innerHTML += rang.innerHTML;
    rang.querySelectorAll("span").forEach((t, i) => { t.style.background = PALETTE[i % PALETTE.length]; if (PALETTE[i % PALETTE.length] === "#5c4ade") t.style.color = "#fff"; if (i >= rang.children.length / 2) t.setAttribute("aria-hidden", "true"); });
    if (calme) return;
    const boucle = gsap.to(rang, { xPercent: -50, repeat: -1, duration: 28, ease: "none" });
    ScrollTrigger.create({ trigger: rang, start: "top bottom", end: "bottom top", onUpdate: (s) => boucle.timeScale(s.direction) });
  });

  // Navigation : les pastilles s'escamotent en descendant, reviennent en remontant
  const items = document.querySelectorAll(".nav-liste li:not(.reste)");
  let dernier = 0, cache = false;
  if (!calme) {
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

  // Les apparitions au défilement
  function apparitions() {
    if (calme) return;
    document.querySelectorAll("[data-titre-3d]").forEach((t) => {
      const s = SplitText.create(t, { type: "lines", linesClass: "ligne-3d" });
      gsap.set(s.lines, { transformPerspective: 1000, z: "5em", rotateY: -45, autoAlpha: 0 });
      ScrollTrigger.create({ trigger: t, start: "top 85%", once: true, onEnter: () => gsap.to(s.lines, { z: 0, rotateY: 0, autoAlpha: 1, duration: 0.85, ease: "ressort", stagger: 0.15 }) });
    });
    document.querySelectorAll("[data-incline]").forEach((t) => {
      const s = SplitText.create(t, { type: "words, chars", charsClass: "car" });
      gsap.set(s.chars, { x: "-0.25em", autoAlpha: 0 });
      ScrollTrigger.create({ trigger: t, start: "top 85%", once: true, onEnter: () => gsap.to(s.chars, { x: 0, autoAlpha: 1, duration: 0.65, ease: "ressort", stagger: { each: 0.015, from: "end" } }) });
    });
    document.querySelectorAll("[data-cartes]").forEach((groupe) => {
      const cartes = groupe.querySelectorAll("[data-carte]");
      gsap.set(cartes, { transformPerspective: 1200, x: "5em", z: "20em", rotateY: -30, scale: 0.75, autoAlpha: 0 });
      ScrollTrigger.create({ trigger: groupe, start: "top 85%", once: true, onEnter: () => gsap.to(cartes, { x: 0, z: 0, rotateY: 0, scale: 1, autoAlpha: 1, duration: 0.85, ease: "ressort", stagger: { amount: 0.2 } }) });
    });
    document.querySelectorAll("[data-lignes]").forEach((liste) => {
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
    if (calme || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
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

  // La transition de page : un carrousel 3D de cartes, sur fond noir
  const scene = document.createElement("div");
  scene.className = "scene";
  scene.innerHTML = '<div class="panneau"></div><div class="panneau"></div><div class="panneau"></div>';
  document.body.appendChild(scene);
  const panneaux = scene.querySelectorAll(".panneau");

  // Les places du carrousel, comme chez Slush : au centre, sur les côtés, hors de l'écran
  const PLACES = {
    centre: { xPercent: 0, rotateY: 0, z: "-85vw" },
    droite: { xPercent: 100, rotateY: -22.5, z: "-85vw" },
    gauche: { xPercent: -100, rotateY: 22.5, z: "-85vw" },
    horsDroite: { xPercent: 200, rotateY: -45, z: "-50vw" },
    horsGauche: { xPercent: -200, rotateY: 45, z: "-50vw" },
  };

  function encadrer() {
    const cadre = document.createElement("div");
    const y = scrollY;
    gsap.set(cadre, { position: "fixed", inset: 0, zIndex: 41, overflow: "hidden", clipPath: "inset(0px round 0em)", transformPerspective: 1000, background: "#000" });
    page.parentNode.insertBefore(cadre, page);
    cadre.appendChild(page);
    gsap.set(page, { position: "absolute", left: 0, right: 0, top: -y });
    return cadre;
  }
  function desencadrer(cadre) {
    cadre.parentNode.insertBefore(page, cadre);
    cadre.remove();
    gsap.set(page, { clearProps: "position,left,right,top" });
  }

  // Le départ finit sur une carte de couleur qui remplit l'écran ; la page suivante
  // s'ouvre sur cette même couleur (le rideau, posé dans son <head>), sans image noire entre les deux.
  function partir(url) {
    if (calme) { gsap.to(page, { autoAlpha: 0, duration: 0.3, onComplete: () => { location.href = url; } }); return; }
    lenis?.stop();
    const [rideau, voisine] = gsap.utils.shuffle([...PALETTE]);
    const cadre = encadrer();
    scene.style.display = "block";
    gsap.set(panneaux, { transformPerspective: 1000, borderRadius: "2em", display: "block", ...PLACES.horsDroite });
    gsap.set(panneaux[0], { backgroundColor: rideau });
    gsap.set(panneaux[1], { backgroundColor: voisine });
    gsap.set(panneaux[2], { display: "none" });
    gsap.to(".nav", { yPercent: -160, duration: 0.4, ease: "net" });
    gsap.timeline({ defaults: { ease: "net" }, onComplete: () => {
      sessionStorage.setItem("arrivee", JSON.stringify({ couleur: rideau }));
      document.documentElement.style.background = rideau;
      location.href = url;
    } })
      .to(cadre, { z: "-85vw", clipPath: "inset(0px round 2em)", duration: 0.5 }, 0)
      .to(panneaux[0], { ...PLACES.droite, duration: 0.5 }, 0)
      .to(cadre, { ...PLACES.gauche, duration: 0.55 }, 0.4)
      .to(panneaux[0], { ...PLACES.centre, duration: 0.55 }, 0.4)
      .to(panneaux[1], { ...PLACES.droite, duration: 0.55 }, 0.4)
      .to(cadre, { ...PLACES.horsGauche, duration: 0.5 }, 0.85)
      .to(panneaux[1], { ...PLACES.horsDroite, duration: 0.5 }, 0.85)
      .to(panneaux[0], { z: 0, borderRadius: 0, duration: 0.5 }, 0.85);
  }

  // L'arrivée part de l'écran plein de la couleur du départ : la carte de couleur recule et
  // sort à gauche, la page arrive par la droite et reprend l'écran.
  function arriver(info) {
    scene.style.display = "block";
    gsap.set(panneaux, { transformPerspective: 1000, display: "none" });
    gsap.set(panneaux[0], { display: "block", backgroundColor: info.couleur, xPercent: 0, rotateY: 0, z: 0, borderRadius: 0 });
    const cadre = encadrer();
    gsap.set(cadre, { ...PLACES.horsDroite, clipPath: "inset(0px round 2em)" });
    gsap.set(page, { visibility: "visible" });
    // Le panneau, identique au rideau, est en place : le rideau peut partir dans la même image.
    document.documentElement.classList.remove("arrivee");
    document.documentElement.style.background = "";
    return gsap.timeline({ defaults: { ease: "net" }, onComplete: () => {
      desencadrer(cadre);
      scene.style.display = "none";
      gsap.set(panneaux, { clearProps: "all" });
      lenis?.start();
      ScrollTrigger.refresh();
    } })
      .to(panneaux[0], { ...PLACES.centre, borderRadius: "2em", duration: 0.5 }, 0)
      .to(cadre, { ...PLACES.droite, duration: 0.5 }, 0)
      .to(panneaux[0], { ...PLACES.horsGauche, duration: 0.6 }, 0.4)
      .to(cadre, { ...PLACES.centre, duration: 0.55 }, 0.4)
      .to(cadre, { z: 0, clipPath: "inset(0px round 0em)", duration: 0.5 }, 0.9)
      .to(".nav", { y: 0, yPercent: 0, duration: 0.8 }, 1.1);
  }

  // Retour arrière : une page restaurée depuis le cache garderait l'état de fin du départ
  addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-transition]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    partir(a.getAttribute("href"));
  });

  // Départ : attendre les polices, puis jouer l'entrée
  const info = JSON.parse(sessionStorage.getItem("arrivee") || "null");
  const polices = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, info ? 300 : 700))]);
  polices.then(() => {
    sessionStorage.removeItem("arrivee");
    window.scrollTo(0, 0);
    if (info && !calme) {
      const tl = arriver(info);
      tl.call(() => { chargement(0); apparitions(); }, null, ">-=0.4");
    } else {
      gsap.set(page, { visibility: "visible" });
      document.documentElement.classList.remove("arrivee");
      gsap.to(".nav", { y: 0, yPercent: 0, duration: calme ? 0 : 0.8, delay: calme ? 0 : 0.35, ease: "net" });
      chargement();
      apparitions();
    }
  });
})();
