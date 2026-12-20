// ============================================================
// PORTFÓLIO - Pedro Firmino Afonso
// JavaScript de interatividade
// ============================================================
// As informações do portfólio (nome, bio, links, projetos) estão
// no arquivo index.html. Este script cuida apenas da interação.
// ============================================================

document.addEventListener('DOMContentLoaded', function() {

    // ============================================================
    // 1. MENU MOBILE (com aria-expanded)
    // ============================================================
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    const menuIcon = document.getElementById('menuIcon');

    function fecharMenu() {
        if (!nav || !menuToggle || !menuIcon) return;
        nav.classList.remove('open');
        menuIcon.className = 'fas fa-bars';
        menuToggle.setAttribute('aria-label', 'Abrir menu');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    function abrirMenu() {
        if (!nav || !menuToggle || !menuIcon) return;
        nav.classList.add('open');
        menuIcon.className = 'fas fa-times';
        menuToggle.setAttribute('aria-label', 'Fechar menu');
        menuToggle.setAttribute('aria-expanded', 'true');
    }

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            if (nav.classList.contains('open')) {
                fecharMenu();
            } else {
                abrirMenu();
            }
        });

        // Fechar menu ao clicar em um link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', fecharMenu);
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', function(e) {
            if (nav.classList.contains('open') &&
                !nav.contains(e.target) &&
                !menuToggle.contains(e.target)) {
                fecharMenu();
            }
        });

        // Fechar menu com ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && nav.classList.contains('open')) {
                fecharMenu();
            }
        });
    }

    // ============================================================
    // 2. SCROLL SUAVE COM OFFSET DO HEADER
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const header = document.getElementById('header');
                const headerHeight = header ? header.offsetHeight : 80;
                const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================================
    // 3. HEADER SCROLL EFFECT + BARRA DE PROGRESSO
    // ============================================================
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scrollProgress');

    function atualizarScroll() {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

        // Header com fundo
        if (header) {
            if (currentScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Barra de progresso
        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (currentScroll / docHeight) * 100 : 0;
            scrollProgress.style.width = progress + '%';
        }
    }

    window.addEventListener('scroll', atualizarScroll, { passive: true });
    atualizarScroll(); // executa uma vez no carregamento

    // ============================================================
    // 4. DARK / LIGHT MODE
    // ============================================================
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    // Verifica preferência salva ou do sistema
    let currentTheme = localStorage.getItem('theme');

    if (!currentTheme) {
        // Se não houver preferência salva, usa a do sistema
        const prefersLight = window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: light)').matches;
        currentTheme = prefersLight ? 'light' : 'dark';
    }

    // Aplica o tema
    function aplicarTema(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    aplicarTema(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const current = document.documentElement.getAttribute('data-theme');
            const newTheme = current === 'dark' ? 'light' : 'dark';
            aplicarTema(newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // ============================================================
    // 5. ANO ATUAL NO FOOTER
    // ============================================================
    const anoAtual = document.getElementById('anoAtual');
    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }

    // ============================================================
    // 6. BACK TO TOP
    // ============================================================
    const backToTop = document.getElementById('backToTop');

    function atualizarBackToTop() {
        if (!backToTop) return;
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        if (currentScroll > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', atualizarBackToTop, { passive: true });
    atualizarBackToTop();

    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================================
    // 7. ANIMAÇÕES DE ENTRADA (Intersection Observer)
    //    Aplica .reveal e .stagger aos elementos
    // ============================================================
    const elementosAnimados = document.querySelectorAll(
        '.sobre-grid, .tecnologias-grid, .projeto-card, .projetos-grid, ' +
        '.contacto-grid, .stat-card, .tech-group, .timeline-item, ' +
        '.contacto-cta, .tech-obs'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elementosAnimados.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // Aplica stagger aos grids (efeito em cascata)
    document.querySelectorAll('.projetos-grid, .tecnologias-grid, .contacto-grid, .timeline')
        .forEach(grid => {
            grid.classList.add('stagger');
            observer.observe(grid);
        });

    // ============================================================
    // 8. CONTADORES ANIMADOS (data-count)
    //    Anima os números das estatísticas quando aparecem
    // ============================================================
    const contadores = document.querySelectorAll('.stat-number[data-count]');

    function animarContador(el) {
        const target = parseInt(el.getAttribute('data-count'), 10);
        if (isNaN(target)) return;

        const duration = 1500; // ms
        const startTime = performance.now();
        const startValue = 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // easing (easeOutCubic)
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(startValue + (target - startValue) * eased);

            el.textContent = currentValue;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }

    const contadorObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animarContador(entry.target);
                contadorObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    contadores.forEach(el => contadorObserver.observe(el));

    // ============================================================
    // 9. ANO ATUAL NO FOOTER (já feito acima)
    // ============================================================
    // (mantido no bloco 5)

    // ============================================================
    // 10. EFEITO DE DIGITAÇÃO NO TÍTULO (opcional)
    //     Descomente se quiser. Requer ajuste no HTML.
    // ============================================================
    // const nomeElemento = document.getElementById('heroName');
    // if (nomeElemento) {
    //     const texto = nomeElemento.textContent;
    //     nomeElemento.textContent = '';
    //     let i = 0;
    //     const interval = setInterval(() => {
    //         if (i < texto.length) {
    //             nomeElemento.textContent += texto.charAt(i);
    //             i++;
    //         } else {
    //             clearInterval(interval);
    //         }
    //     }, 80);
    // }

    console.log('🚀 Portfólio de Pedro Firmino Afonso carregado com sucesso!');
});
