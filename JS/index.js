// Menu Hamburguer Responsivo
document.addEventListener('DOMContentLoaded', function() {
    // Só criar botão hamburguer em telas menores que 1024px
    if (window.innerWidth <= 1023) {
        // Criar botão hamburguer
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '☰';
        document.querySelector('.nome').appendChild(menuToggle);
        
        // Criar overlay
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        document.body.appendChild(overlay);
        
        // Elementos do DOM
        const menu = document.querySelector('.menu ul');
        const menuLinks = document.querySelectorAll('.menu a');
        
        // Abrir/fechar menu
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            menu.classList.toggle('active');
            overlay.classList.toggle('active');
        });
        
        // Fechar menu ao clicar no overlay
        overlay.addEventListener('click', function() {
            menu.classList.remove('active');
            overlay.classList.remove('active');
        });
        
        // Fechar menu ao clicar em um link
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                menu.classList.remove('active');
                overlay.classList.remove('active');
            });
        });
        
        // Fechar menu ao pressionar ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                menu.classList.remove('active');
                overlay.classList.remove('active');
            }
        });
        
        // Ajustar menu quando redimensionar a tela
        window.addEventListener('resize', function() {
            if (window.innerWidth > 1023) {
                // Se voltar para desktop, esconder menu mobile
                menu.classList.remove('active');
                overlay.classList.remove('active');
            }
        });
    }
});

// Se quiser que o botão hamburguer apareça/desapareça ao redimensionar
function checkWindowSize() {
    const menuToggle = document.querySelector('.menu-toggle');
    const overlay = document.querySelector('.overlay');
    
    if (window.innerWidth <= 1023 && !menuToggle) {
        // Criar botão hamburguer se não existir
        const newMenuToggle = document.createElement('button');
        newMenuToggle.className = 'menu-toggle';
        newMenuToggle.innerHTML = '☰';
        document.querySelector('.nome').appendChild(newMenuToggle);
        
        // Criar overlay se não existir
        if (!overlay) {
            const newOverlay = document.createElement('div');
            newOverlay.className = 'overlay';
            document.body.appendChild(newOverlay);
        }
    } else if (window.innerWidth > 1023 && menuToggle) {
        // Remover botão hamburguer em desktop
        menuToggle.remove();
        if (overlay) overlay.remove();
        
        // Garantir que menu esteja visível
        const menu = document.querySelector('.menu ul');
        if (menu) menu.classList.remove('active');
    }
}

// Verificar tamanho da tela ao carregar e redimensionar
window.addEventListener('load', checkWindowSize);
window.addEventListener('resize', checkWindowSize);