/**
 * Landing Page - Acolhimento & Ancestralidade
 * JavaScript Vanilla - Funcionalidades
 */

// ========================================
// FUNÇÕES DE NAVEGAÇÃO
// ========================================

/**
 * Scroll suave para a seção de contato
 */
function scrollToContact() {
    const contactSection = document.getElementById('contato');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Scroll suave para seções ao clicar em links de navegação
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Ignora links sem seção válida
        if (href === '#' || href === '#0') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// ACCORDION FAQ
// ========================================

/**
 * Toggle para abrir/fechar FAQ
 */
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Fecha todos os outros FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle o FAQ atual
    faqItem.classList.toggle('active');
}

/**
 * Fechar FAQ ao clicar fora
 */
document.addEventListener('click', function(e) {
    if (!e.target.closest('.faq-item')) {
        // Opcional: descomente para fechar ao clicar fora
        // document.querySelectorAll('.faq-item').forEach(item => {
        //     item.classList.remove('active');
        // });
    }
});

// ========================================
// FORMULÁRIO DE CONTATO
// ========================================

/**
 * Manipular envio do formulário
 */
function handleSubmit(event) {
    event.preventDefault();
    
    // Obter dados do formulário
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Validar campos
    if (!name || !email || !message) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    // Aqui você pode:
    // 1. Enviar para um backend
    // 2. Usar um serviço como Formspree, Firebase, etc.
    // 3. Enviar email via EmailJS
    
    console.log('Formulário enviado:', {
        name,
        email,
        phone,
        message
    });
    
    // Mostrar mensagem de sucesso
    alert('Obrigado! Entraremos em contato em breve.');
    
    // Limpar formulário
    event.target.reset();
}

// ========================================
// ANIMAÇÕES AO SCROLL
// ========================================

/**
 * Observador de intersecção para animações
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.about-card, .service-card, .testimonial-card').forEach(el => {
    observer.observe(el);
});

// ========================================
// NAVBAR ATIVA
// ========================================

/**
 * Destacar link de navegação ativo
 */
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`a[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.style.color = '';
                });
                navLink.style.color = 'var(--primary)';
                navLink.style.fontWeight = '700';
            }
        }
    });
});

// ========================================
// LAZY LOADING DE IMAGENS
// ========================================

/**
 * Lazy loading para imagens
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// DARK MODE (OPCIONAL)
// ========================================

/**
 * Toggle para modo escuro (opcional)
 */
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Carregar preferência de dark mode
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ========================================
// UTILITÁRIOS
// ========================================

/**
 * Formatar telefone
 */
function formatPhone(phone) {
    return phone.replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2')
        .replace(/(\d{4})-(\d)(\d{4})$/, '$1-$2 $3');
}

/**
 * Validar email
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Copiar para clipboard
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copiado para a área de transferência!');
    });
}

// ========================================
// INICIALIZAÇÃO
// ========================================

/**
 * Função de inicialização
 */
function init() {
    console.log('Landing Page carregada com sucesso!');
    
    // Adicionar event listeners
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', handleSubmit);
    }
    
    // Inicializar componentes
    initializeComponents();
}

/**
 * Inicializar componentes
 */
function initializeComponents() {
    // Adicionar classes aos elementos
    document.querySelectorAll('.about-card').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
    
    document.querySelectorAll('.service-card').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

// Executar ao carregar a página
document.addEventListener('DOMContentLoaded', init);

// ========================================
// ANALYTICS (OPCIONAL)
// ========================================

/**
 * Rastrear eventos (Google Analytics, Mixpanel, etc.)
 */
function trackEvent(eventName, eventData) {
    console.log(`Evento: ${eventName}`, eventData);
    
    // Integrar com Google Analytics
    // if (window.gtag) {
    //     gtag('event', eventName, eventData);
    // }
}

// Rastrear cliques em botões
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        trackEvent('button_click', {
            button_text: this.textContent,
            button_class: this.className
        });
    });
});

// ========================================
// SERVICE WORKER (OPCIONAL - PWA)
// ========================================

/**
 * Registrar Service Worker para PWA
 */
if ('serviceWorker' in navigator) {
    // Descomente para ativar PWA
    // navigator.serviceWorker.register('/sw.js').then(registration => {
    //     console.log('Service Worker registrado:', registration);
    // });
}

// ========================================
// PERFORMANCE
// ========================================

/**
 * Medir performance
 */
window.addEventListener('load', function() {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Tempo de carregamento:', pageLoadTime + 'ms');
    }
});
