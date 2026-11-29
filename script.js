// Animações do portfólio: barra de progresso, menu ativo e revelação ao rolar.
(() => {
    const raiz = document.documentElement;
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Barra de progresso de leitura e sombra no topo
    const barra = document.querySelector(".progresso");
    const topo = document.querySelector(".topo");
    let pendente = false;
    const aoRolar = () => {
        pendente = false;
        const max = raiz.scrollHeight - raiz.clientHeight;
        const fracao = max > 0 ? raiz.scrollTop / max : 0;
        barra.style.transform = `scaleX(${fracao})`;
        topo.classList.toggle("rolou", raiz.scrollTop > 8);
    };
    window.addEventListener("scroll", () => {
        if (!pendente) {
            pendente = true;
            requestAnimationFrame(aoRolar);
        }
    }, { passive: true });
    aoRolar();

    // Menu marca a seção visível
    const links = new Map(
        [...document.querySelectorAll(".topo nav a")].map((a) => [a.getAttribute("href").slice(1), a])
    );
    const secoes = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    const observarMenu = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (!e.isIntersecting) return;
            links.forEach((a) => a.removeAttribute("aria-current"));
            links.get(e.target.id)?.setAttribute("aria-current", "true");
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach((s) => observarMenu.observe(s));

    // Revelação suave ao rolar (uma vez por elemento)
    if (semMovimento || !("IntersectionObserver" in window)) return;
    const alvos = document.querySelectorAll(
        ".secao-cab, .duas-colunas > div, .caso > *, .subtitulo, .projeto, .cursos > *, .contato .secao-corpo > *"
    );
    const observarRevelar = new IntersectionObserver((entradas, obs) => {
        entradas.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add("visivel");
            obs.unobserve(e.target);
        });
    }, { rootMargin: "0px 0px -8% 0px" });
    alvos.forEach((el) => {
        el.classList.add("revelar");
        observarRevelar.observe(el);
    });
})();
