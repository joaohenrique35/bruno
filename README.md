# Landing Page - Acolhimento & Ancestralidade (HTML/CSS/JS Vanilla)

Uma landing page moderna, profissional e culturalmente sensível para psicólogos especialistas em atendimento para pessoas pretas. **Versão 100% HTML, CSS e JavaScript vanilla - sem dependências externas!**

## 📋 Estrutura do Projeto

```
landing-page-psicologo-vanilla/
├── index.html              # Arquivo HTML principal
├── css/
│   └── styles.css         # Estilos CSS completos
├── js/
│   └── main.js            # JavaScript vanilla
├── images/                # Imagens do site
│   ├── hero-background.png
│   ├── psychologist-portrait.png
│   ├── healing-illustration.png
│   └── community-connection.png
└── README.md              # Este arquivo
```

## 🚀 Como Usar

### Opção 1: Abrir Localmente
1. Extraia os arquivos
2. Abra `index.html` em seu navegador
3. Pronto! Não há dependências para instalar

### Opção 2: Servir com um Servidor Local

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (com http-server):**
```bash
npx http-server
```

**PHP:**
```bash
php -S localhost:8000
```

Depois acesse `http://localhost:8000`

## 🎨 Customização

### Alterar Cores

Edite `css/styles.css` e procure por `:root`:

```css
:root {
    --primary: #4a7c59;        /* Verde Musgo */
    --secondary: #c85a54;      /* Terracota */
    --accent: #d4a574;         /* Ouro */
    --background: #f9f8f6;
    --foreground: #1a1a1a;
    /* ... */
}
```

**Cores Atuais:**
- **Primária (Verde Musgo):** `#4a7c59` - Confiança, crescimento, natureza
- **Secundária (Terracota):** `#c85a54` - Calor, ancestralidade, terra
- **Acento (Ouro):** `#d4a574` - Valor, dignidade, realeza

### Alterar Textos

Edite `index.html` e procure pelo texto que deseja mudar. Exemplos:

```html
<!-- Hero Section -->
<h2 class="hero-title">Psicologia que acolhe sua história preta</h2>

<!-- Informações de Contato -->
<a href="mailto:contato@psicologiapreta.com.br">
    contato@psicologiapreta.com.br
</a>
```

### Alterar Imagens

Substitua os arquivos em `images/`:
- `hero-background.png` - Fundo do hero
- `psychologist-portrait.png` - Foto da psicóloga
- `healing-illustration.png` - Ilustração de cura
- `community-connection.png` - Conexão comunitária

Ou atualize os caminhos em `index.html`:
```html
<img src="images/seu-arquivo.png" alt="Descrição">
```

### Alterar Informações de Contato

Procure por estas linhas em `index.html`:

```html
<!-- Email -->
<a href="mailto:seu-email@exemplo.com">seu-email@exemplo.com</a>

<!-- WhatsApp -->
<a href="https://wa.me/5511999999999">(11) 9 9999-9999</a>

<!-- Telefone -->
<a href="tel:+5511999999999">(11) 9 9999-9999</a>
```

### Alterar Tipografia

As fontes estão definidas em `css/styles.css`:

```css
--font-display: 'Playfair Display', serif;  /* Títulos */
--font-body: 'Montserrat', sans-serif;      /* Corpo */
```

Para usar outras fontes do Google Fonts, edite `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=SuaFonte:wght@400;700&display=swap" rel="stylesheet">
```

## 🔧 Funcionalidades JavaScript

### Scroll Suave
- Clique em qualquer link de navegação para scroll suave
- Botões "Agendar Consulta" levam à seção de contato

### FAQ Interativo
- Clique nas perguntas para expandir/recolher respostas
- Suporte a múltiplas FAQs abertas simultaneamente

### Formulário de Contato
- Validação básica de campos
- Mensagem de sucesso ao enviar
- Pronto para integração com backend

### Animações
- Fade-in ao scroll
- Hover effects em cards
- Transições suaves

### Responsividade
- Mobile-first design
- Breakpoints: 768px, 1024px
- Totalmente responsivo

## 📱 Seções da Landing Page

1. **Header** - Navegação principal
2. **Hero** - Seção inicial com CTA
3. **About** - Por que Psicologia Preta importa
4. **Services** - 6 pautas de atendimento
5. **Professional** - Sobre a profissional
6. **Testimonials** - Depoimentos de pacientes
7. **FAQ** - Perguntas frequentes
8. **Contact** - Formulário de contato
9. **Footer** - Informações e links

## 🚀 Deploy

### GitHub Pages
1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Vá em Settings → Pages
4. Selecione a branch `main`
5. Seu site estará em `https://seu-usuario.github.io/seu-repositorio`

### Netlify
1. Acesse [netlify.com](https://netlify.com)
2. Clique em "New site from Git"
3. Conecte seu repositório GitHub
4. Configure a build (deixe em branco para HTML puro)
5. Deploy automático!

### Vercel
1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe seu repositório GitHub
4. Vercel detectará automaticamente
5. Deploy em poucos segundos

### Seu Próprio Servidor
1. Faça upload dos arquivos via FTP/SSH
2. Configure o servidor web (Apache, Nginx, etc.)
3. Aponte seu domínio para o servidor
4. Pronto!

## 🔐 Integração com Backend

### Formulário de Contato

Atualmente, o formulário mostra uma mensagem de sucesso mas não envia dados. Para ativar:

**Opção 1: Formspree**
```html
<form action="https://formspree.io/f/SEU_ID" method="POST">
    <!-- campos do formulário -->
</form>
```

**Opção 2: Firebase**
```javascript
// Adicionar Firebase SDK
// Configurar e enviar dados
```

**Opção 3: Backend Próprio**
```javascript
fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message })
})
```

## 📊 SEO e Metadados

Customize em `index.html`:

```html
<meta name="description" content="Sua descrição aqui">
<meta name="keywords" content="psicologia, preta, antirracista">
<title>Seu Título Aqui</title>
```

## 🎯 Otimizações

### Performance
- Sem dependências externas = carregamento rápido
- CSS e JS minificados (opcional)
- Imagens otimizadas

### Acessibilidade
- Semântica HTML5 correta
- Contraste de cores adequado
- Navegação por teclado
- Labels em formulários

### SEO
- Títulos e meta tags
- Estrutura de headings correta
- Links internos otimizados
- Mobile-friendly

## 🐛 Troubleshooting

### Imagens não aparecem
- Verifique se os arquivos estão em `images/`
- Confirme os caminhos em `index.html`
- Use caminhos relativos: `images/arquivo.png`

### Estilos não aplicam
- Verifique se `css/styles.css` está no mesmo diretório
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Verifique o console (F12) para erros

### JavaScript não funciona
- Verifique se `js/main.js` está no mesmo diretório
- Abra o console (F12) para ver erros
- Certifique-se de estar usando um navegador moderno

## 📚 Recursos Úteis

- [MDN Web Docs](https://developer.mozilla.org)
- [CSS-Tricks](https://css-tricks.com)
- [JavaScript.info](https://javascript.info)
- [Google Fonts](https://fonts.google.com)
- [Can I Use](https://caniuse.com)

## 📄 Licença

Este projeto é fornecido como está para uso pessoal e comercial.

## 👥 Suporte

Para dúvidas ou sugestões, entre em contato através do formulário de contato da landing page.

---

**Desenvolvido com ❤️ para psicólogos especialistas em Psicologia Preta**

**Versão:** 1.0.0  
**Última atualização:** Janeiro 2026  
**Compatibilidade:** Todos os navegadores modernos (Chrome, Firefox, Safari, Edge)
