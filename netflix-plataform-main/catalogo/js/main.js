document.addEventListener('DOMContentLoaded', async () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');

        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    const container = document.getElementById('main-content');
    const expandBtn = document.getElementById('expand-btn');

    function setMobileCollapse() {
        if (!container || !expandBtn) return;

        if (window.matchMedia('(max-width: 768px)').matches) {
            container.classList.add('collapsed');
            expandBtn.style.display = 'inline-block';
            expandBtn.textContent = 'Mostrar mais';
        } else {
            container.classList.remove('collapsed');
            expandBtn.style.display = 'none';
        }
    }

    if (expandBtn) {
        expandBtn.addEventListener('click', () => {
            if (!container) return;
            const isCollapsed = container.classList.contains('collapsed');
            if (isCollapsed) {
                container.classList.remove('collapsed');
                expandBtn.textContent = 'Ver menos';
            } else {
                container.classList.add('collapsed');
                expandBtn.textContent = 'Mostrar mais';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    setMobileCollapse();
    window.addEventListener('resize', setMobileCollapse);

    if (container) {
        const { categories } = await import('./data.js');
        const { createCarousel } = await import('./components/Carousel.js');

        const renderChunk = (index) => {
            const end = Math.min(index + 1, categories.length); // um carrossel por ciclo
            for (let i = index; i < end; i++) {
                const carousel = createCarousel(categories[i]);
                container.appendChild(carousel);
            }

            if (end < categories.length) {
                if ('requestIdleCallback' in window) {
                    requestIdleCallback(() => renderChunk(end), { timeout: 200 });
                } else {
                    setTimeout(() => renderChunk(end), 16);
                }
            }
        };

        renderChunk(0);
    }
});
