document.addEventListener('DOMContentLoaded', () => {
    const URL_OFICIAL = 'https://bgarcia80.github.io/SitePortfolio_MercadoNelsol/';

    // 1. Atualiza o ano no rodapé automaticamente sem alterar os créditos do desenvolvedor
    const footerTexto = document.getElementById('copyright');
    if (footerTexto) {
        const anoAtual = new Date().getFullYear();
        footerTexto.innerHTML = `&copy; ${anoAtual} Mercado Nelsol - Todos os direitos reservados.`;
    }

    // 2. Saudação dinâmica e acolhedora conforme o horário de Brasília
    const paragrafoSobre = document.querySelector('#sobre p');
    if (paragrafoSobre) {
        const horaBrasilia = Number(
            new Date().toLocaleTimeString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                hour: '2-digit',
                hour12: false
            })
        );

        let saudacao = 'Bem-vindo';
        if (horaBrasilia >= 5 && horaBrasilia < 12) {
            saudacao = 'Bom dia e seja muito bem-vindo';
        } else if (horaBrasilia >= 12 && horaBrasilia < 18) {
            saudacao = 'Boa tarde e seja muito bem-vindo';
        } else {
            saudacao = 'Boa noite e seja muito bem-vindo';
        }

        paragrafoSobre.innerHTML = paragrafoSobre.innerHTML.replace('Bem-vindo', saudacao);
    }

    // 3. Relógio em tempo real (Horário de Brasília)
    const elementoRelogio = document.getElementById('relogio-brasilia');
    if (elementoRelogio) {
        function atualizarRelogio() {
            const agora = new Date();
            const horaFormatada = agora.toLocaleTimeString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            elementoRelogio.textContent = `Horário de Brasília: ${horaFormatada}`;
        }

        atualizarRelogio();
        setInterval(atualizarRelogio, 1000);
    }

    // 4. Animação suave ao rolar a página (Scroll Reveal)
    const secoesRevelar = document.querySelectorAll('.revelar');
    if ('IntersectionObserver' in window) {
        const observador = new IntersectionObserver((entradas, obs) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    obs.unobserve(entrada.target);
                }
            });
        }, {
            threshold: 0.12
        });

        secoesRevelar.forEach((secao) => observador.observe(secao));
    } else {
        // Fallback para navegadores muito antigos
        secoesRevelar.forEach((secao) => secao.classList.add('visivel'));
    }

    // 5. Slideshow automático (sem setas e sem bolinhas)
    const slideshowContainer = document.getElementById('slideshow');
    const slides = document.querySelectorAll('#slideshow .slide');
    if (slideshowContainer && slides.length > 1) {
        let slideAtual = 0;

        function proximoSlide() {
            slides[slideAtual].classList.remove('ativo');
            slideAtual = (slideAtual + 1) % slides.length;
            slides[slideAtual].classList.add('ativo');
        }

        let intervaloSlide = setInterval(proximoSlide, 4000);

        // Pausa a troca enquanto o visitante passa o mouse ou foca na imagem
        slideshowContainer.addEventListener('mouseenter', () => clearInterval(intervaloSlide));
        slideshowContainer.addEventListener('mouseleave', () => {
            intervaloSlide = setInterval(proximoSlide, 4000);
        });
    }

    // 6. Janela Modal de Compartilhamento (WhatsApp, Instagram e X) com foco acessível
    const btnCompartilhar = document.getElementById('btn-compartilhar');
    const modal = document.getElementById('modal-compartilhar');
    const btnFecharModal = document.getElementById('btn-fechar-modal');
    const linkWhatsapp = document.getElementById('share-whatsapp');
    const btnInstagram = document.getElementById('share-instagram');
    const linkX = document.getElementById('share-x');
    const avisoCopia = document.getElementById('aviso-copia');

    if (btnCompartilhar && modal) {
        const urlCodificada = encodeURIComponent(URL_OFICIAL);
        const textoCompartilhamento = encodeURIComponent(
            'Confira o Mercado Nelsol na Vila Carlina, Mauá: Padaria, Hortifrúti, Hidráulica e Elétrica!'
        );

        linkWhatsapp.href = `https://api.whatsapp.com/send?text=${textoCompartilhamento}%20${urlCodificada}`;
        linkX.href = `https://twitter.com/intent/tweet?text=${textoCompartilhamento}&url=${urlCodificada}`;

        function abrirModal() {
            avisoCopia.textContent = '';
            modal.classList.add('ativo');
            modal.setAttribute('aria-hidden', 'false');
            btnFecharModal.focus(); // Move o foco para dentro da janela para acessibilidade
        }

        function fecharModal() {
            modal.classList.remove('ativo');
            modal.setAttribute('aria-hidden', 'true');
            btnCompartilhar.focus(); // Devolve o foco ao botão que abriu a janela
        }

        btnCompartilhar.addEventListener('click', abrirModal);
        btnFecharModal.addEventListener('click', fecharModal);

        modal.addEventListener('click', (evento) => {
            if (evento.target === modal) {
                fecharModal();
            }
        });

        document.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape' && modal.classList.contains('ativo')) {
                fecharModal();
            }
        });

        btnInstagram.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(URL_OFICIAL);
                avisoCopia.textContent = 'Link copiado! Agora é só colar no seu Instagram.';
            } catch (erro) {
                avisoCopia.textContent = 'Copie o endereço do site para colar no Instagram.';
            }
            window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
        });
    }
});