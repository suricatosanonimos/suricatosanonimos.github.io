// js/main.js — nova fase: tecnologia, IA e serviços web
document.addEventListener('DOMContentLoaded', () => {
    const ia = {
        categoria: "IA | Pequenos negócios",
        titulo: "IA gratuita para pequenos negócios: por onde começar sem gastar nada",
        resumo: "ChatGPT, Gemini, Claude e Copilot têm planos gratuitos que já resolvem texto, atendimento e organização. Veja o que cada um faz e onde estão os limites.",
        data: "22/12/2026",
        imagem: "img/noticias/ia-gratuita-pequenos-negocios.svg",
        link: "ia/ferramentas-ia-gratuitas-pequenos-negocios.html"
    };
    const agendame = {
        categoria: "Serviços web | Pequenos negócios",
        titulo: "Agendamento online para salões e barbearias: como funciona o Agendame",
        resumo: "Cliente marca sozinho pelo link, 24 horas por dia, com lembretes pelo WhatsApp. Plataforma brasileira oferece 7 dias grátis sem cartão.",
        data: "16/12/2026",
        imagem: "img/noticias/agendame.svg",
        link: "noticias/brasil/agendame-agendamento-online-saloes-barbearias.html"
    };
    const noticias = {
        ultimas: [ia, agendame],
        ia: [ia],
        servicos: [agendame]
    };
    const maisLidas = [
        { titulo: ia.titulo, link: ia.link },
        { titulo: agendame.titulo, link: agendame.link }
    ];
    function criarCard(noticia) {
        return `
            <article class="card">
                <a href="${noticia.link}" style="text-decoration: none; color: inherit;">
                    <img class="card-img" src="${noticia.imagem}" alt="${noticia.titulo}" loading="lazy">
                    <div class="card-content">
                        <span class="card-category">${noticia.categoria}</span>
                        <h3 class="card-title">${noticia.titulo}</h3>
                        <p class="card-summary">${noticia.resumo.substring(0, 100)}${noticia.resumo.length > 100 ? '...' : ''}</p>
                        <div class="card-date">📅 ${noticia.data}</div>
                    </div>
                </a>
            </article>
        `;
    }
    function renderizarGrid(containerId, arrayNoticias) {
        const container = document.getElementById(containerId);
        if (container) container.innerHTML = arrayNoticias.map(criarCard).join('');
    }
    renderizarGrid('ultimasNoticiasGrid', noticias.ultimas);
    renderizarGrid('iaGrid', noticias.ia);
    renderizarGrid('servicosGrid', noticias.servicos);
    const maisLidasList = document.getElementById('maisLidasList');
    if (maisLidasList) {
        maisLidasList.innerHTML = maisLidas.map((item, i) =>
            `<li><a href="${item.link}">📌 ${i + 1}. ${item.titulo}</a></li>`).join('');
    }
    const menuToggle = document.getElementById('menuToggle');
    const navList = document.getElementById('navList');
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => navList.classList.toggle('active'));
        navList.querySelectorAll('a').forEach(link =>
            link.addEventListener('click', () => navList.classList.remove('active')));
    }
    const newsletterForm = document.getElementById('newsletterForm');
    const feedbackSpan = document.getElementById('formFeedback');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletterEmail');
            const email = emailInput.value.trim();
            if (email && email.includes('@') && email.includes('.')) {
                feedbackSpan.textContent = '✅ Inscrição confirmada! Você receberá nossas atualizações.';
                feedbackSpan.style.color = '#008A2E';
                emailInput.value = '';
            } else {
                feedbackSpan.textContent = '⚠️ Por favor, insira um e-mail válido.';
                feedbackSpan.style.color = '#B33';
            }
            setTimeout(() => { feedbackSpan.textContent = ''; }, 4000);
        });
    }
});
