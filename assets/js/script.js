// ========================================
// ASTRO MYSTIC - JavaScript Principal
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  // Inicializar todas as funcionalidades
  initHeader();
  initMobileMenu();
  initScrollAnimations();
  initZodiacFilter();
  initHoroscopeDaily();
  initCompatibility();
  initMapaAstral();
  initFAQ();
  initNewsletter();
  initSignoDetail();
  initSmoothScroll();
});

// Header scroll effect
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Mobile menu toggle
function initMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!navToggle || !navMenu) return;
  
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
  });
  
  // Fechar menu ao clicar em link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });
}

// Scroll reveal animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
  });
}

// Zodiac filter
function initZodiacFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn[data-elemento]');
  const zodiacCards = document.querySelectorAll('.zodiac-card');
  
  if (!filterBtns.length) return;
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const elemento = btn.dataset.elemento;
      
      zodiacCards.forEach(card => {
        if (elemento === 'todos' || card.dataset.elemento === elemento) {
          card.style.display = 'block';
          setTimeout(() => card.style.opacity = '1', 10);
        } else {
          card.style.opacity = '0';
          setTimeout(() => card.style.display = 'none', 300);
        }
      });
    });
  });
}

// Horóscopo diário
function initHoroscopeDaily() {
  const select = document.getElementById('horoscopo-signo');
  const resultDiv = document.getElementById('horoscopo-resultado');
  
  if (!select || !resultDiv) return;
  
  select.addEventListener('change', (e) => {
    const signoId = e.target.value;
    if (!signoId) {
      resultDiv.style.display = 'none';
      return;
    }
    
    const horoscopo = getHoroscopoDiario(signoId);
    const signo = getSignoById(signoId);
    
    if (!horoscopo || !signo) return;
    
    const hoje = new Date().toLocaleDateString('pt-BR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    
    resultDiv.innerHTML = `
      <div class="horoscope-header">
        <span class="horoscope-symbol">${signo.simbolo}</span>
        <div class="horoscope-info">
          <h3>${signo.nome}</h3>
          <span class="horoscope-date">${hoje}</span>
        </div>
      </div>
      
      <div class="horoscope-section">
        <h4>✨ Geral</h4>
        <p>${horoscopo.geral}</p>
      </div>
      
      <div class="horoscope-section">
        <h4>💕 Amor</h4>
        <p>${horoscopo.amor}</p>
      </div>
      
      <div class="horoscope-section">
        <h4>💼 Trabalho</h4>
        <p>${horoscopo.trabalho}</p>
      </div>
      
      <div class="horoscope-section">
        <h4>🏥 Saúde</h4>
        <p>${horoscopo.saude}</p>
      </div>
      
      <div class="horoscope-meta">
        <div class="meta-item">
          <span class="meta-label">Número</span>
          <span class="meta-value">${horoscopo.numerologia}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Cor</span>
          <span class="meta-value">${horoscopo.corDoDia}</span>
        </div>
      </div>
    `;
    
    resultDiv.style.display = 'block';
    resultDiv.classList.add('animate-fadeIn');
  });
}

// Compatibilidade
function initCompatibility() {
  const form = document.getElementById('compatibility-form');
  const resultDiv = document.getElementById('compatibility-result');
  
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const signo1 = document.getElementById('signo1').value;
    const signo2 = document.getElementById('signo2').value;
    
    if (!signo1 || !signo2) {
      alert('Por favor, selecione ambos os signos.');
      return;
    }
    
    const compatibilidade = calcularCompatibilidade(signo1, signo2);
    if (!compatibilidade) return;
    
    const scoreDeg = (compatibilidade.score / 100) * 360;
    
    resultDiv.style.setProperty('--score-deg', `${scoreDeg}deg`);
    resultDiv.innerHTML = `
      <div class="score-circle" style="--score-deg: ${scoreDeg}deg">
        <span class="score-number">${compatibilidade.score}%</span>
      </div>
      <h3 class="score-message">${compatibilidade.mensagem}</h3>
      <div class="score-details">
        <p><strong>${compatibilidade.signo1}</strong> (${getElementoNome(compatibilidade.elemento1)}) com 
        <strong>${compatibilidade.signo2}</strong> (${getElementoNome(compatibilidade.elemento2)})</p>
        <p class="mt-sm text-muted">Elementos ${compatibilidade.elemento1 === compatibilidade.elemento ? 'iguais' : 'diferentes'} criam dinâmicas únicas no relacionamento.</p>
      </div>
    `;
    
    resultDiv.classList.add('visible');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function getElementoNome(elemento) {
  const nomes = {
    fogo: 'Fogo 🔥',
    terra: 'Terra 🌍',
    ar: 'Ar 💨',
    agua: 'Água 💧'
  };
  return nomes[elemento] || elemento;
}

// Mapa Astral Form
function initMapaAstral() {
  const form = document.getElementById('mapa-astral-form');
  
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const dataNascimento = document.getElementById('data-nascimento').value;
    const horaNascimento = document.getElementById('hora-nascimento').value;
    const localNascimento = document.getElementById('local-nascimento').value.trim();
    
    // Validação simples
    if (!nome || !dataNascimento || !horaNascimento || !localNascimento) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    
    // Simulação de cálculo do mapa astral
    const resultadoDiv = document.getElementById('mapa-astral-resultado');
    if (resultadoDiv) {
      resultadoDiv.innerHTML = `
        <div class="text-center mt-xl">
          <p class="text-gold mb-md">✨ Mapa Astral calculado com sucesso!</p>
          <p class="text-secondary">
            Olá, <strong>${nome}</strong>! Seu mapa astral foi calculado para:<br>
            📅 ${new Date(dataNascimento).toLocaleDateString('pt-BR')} às ${horaNascimento}<br>
            📍 ${localNascimento}
          </p>
          <p class="mt-md text-muted">
            Em uma implementação real, aqui seriam exibidas as posições planetárias, 
            ascendente, casas astrológicas e interpretações detalhadas.
          </p>
          <button class="btn btn-primary mt-lg" onclick="alert('Funcionalidade de consulta será implementada em breve!')">
            Agendar Consulta Completa
          </button>
        </div>
      `;
      resultadoDiv.style.display = 'block';
      resultadoDiv.classList.add('animate-fadeIn');
    }
  });
}

// FAQ Accordion
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all items
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// Newsletter
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = form.querySelector('.newsletter-input').value.trim();
    
    if (!email || !isValidEmail(email)) {
      alert('Por favor, insira um e-mail válido.');
      return;
    }
    
    // Simulação de envio
    alert(`Obrigado por se inscrever! 🌟\n\nEnviamos um e-mail de confirmação para ${email}.`);
    form.reset();
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Signo Detail Page
function initSignoDetail() {
  // Verifica se estamos na página de detalhes do signo
  const pathParts = window.location.pathname.split('/');
  const lastPart = pathParts[pathParts.length - 1];
  
  if (!lastPart.includes('signo-') || !lastPart.endsWith('.html')) return;
  
  const signoId = lastPart.replace('signo-', '').replace('.html', '');
  const signo = getSignoById(signoId);
  
  if (!signo) return;
  
  // Atualiza título da página
  document.title = `${signo.nome} - Astro Mystic`;
  
  // Preenche conteúdo se existir container
  renderSignoDetail(signo);
}

function renderSignoDetail(signo) {
  const heroSymbol = document.querySelector('.signo-detail-symbol');
  const heroTitle = document.querySelector('.signo-detail-title');
  const heroDates = document.querySelector('.signo-detail-dates');
  
  if (heroSymbol) heroSymbol.textContent = signo.simbolo;
  if (heroTitle) heroTitle.textContent = signo.nome;
  if (heroDates) heroDates.textContent = signo.datas;
  
  // Preenche informações adicionais se existirem elementos
  const infoBoxes = document.querySelectorAll('.info-box');
  infoBoxes.forEach(box => {
    const label = box.querySelector('.info-label');
    const value = box.querySelector('.info-value');
    if (!label || !value) return;
    
    const key = label.textContent.toLowerCase().trim();
    
    switch(key) {
      case 'elemento':
        value.textContent = capitalizeFirst(signo.elemento);
        break;
      case 'modalidade':
        value.textContent = capitalizeFirst(signo.modalidade);
        break;
      case 'planeta regente':
        value.textContent = signo.planetaRegente;
        break;
      case 'casa':
        value.textContent = signo.casaNatural + 'ª Casa';
        break;
      case 'cor':
        value.textContent = signo.cor;
        break;
      case 'pedra':
        value.textContent = signo.pedra;
        break;
      case 'metal':
        value.textContent = signo.metal;
        break;
    }
  });
  
  // Descrição
  const descricaoEl = document.getElementById('signo-descricao');
  if (descricaoEl) {
    descricaoEl.textContent = signo.descricao;
  }
  
  // Personalidade
  const personalidadeEl = document.getElementById('signo-personalidade');
  if (personalidadeEl) {
    personalidadeEl.textContent = signo.personalidade;
  }
  
  // Defeitos
  const defeitosEl = document.getElementById('signo-defeitos');
  if (defeitosEl) {
    defeitosEl.textContent = signo.defeitos;
  }
  
  // Gostos
  const gostosEl = document.getElementById('signo-gostos');
  if (gostosEl) {
    gostosEl.textContent = signo.gostos;
  }
  
  // Não gosta
  const naoGostaEl = document.getElementById('signo-nao-gosta');
  if (naoGostaEl) {
    naoGostaEl.textContent = signo.naoGosta;
  }
  
  // Compatibilidade
  renderCompatibilidade(signo);
}

function renderCompatibilidade(signo) {
  const altaContainer = document.getElementById('comp-alta');
  const mediaContainer = document.getElementById('comp-media');
  const baixaContainer = document.getElementById('comp-baixa');
  
  if (altaContainer) {
    altaContainer.innerHTML = signo.compatibilidadeAlta
      .map(id => {
        const s = getSignoById(id);
        return s ? `<span class="comp-sign">${s.simbolo} ${s.nome}</span>` : '';
      }).join('');
  }
  
  if (mediaContainer) {
    mediaContainer.innerHTML = signo.compatibilidadeMedia
      .map(id => {
        const s = getSignoById(id);
        return s ? `<span class="comp-sign">${s.simbolo} ${s.nome}</span>` : '';
      }).join('');
  }
  
  if (baixaContainer) {
    baixaContainer.innerHTML = signo.compatibilidadeBaixa
      .map(id => {
        const s = getSignoById(id);
        return s ? `<span class="comp-sign">${s.simbolo} ${s.nome}</span>` : '';
      }).join('');
  }
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Smooth scroll para links internos
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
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
}

// Utilitário para carregar conteúdo dinâmico
function loadBlogPosts() {
  const blogGrid = document.querySelector('.blog-grid');
  if (!blogGrid) return;
  
  const posts = getAllBlogPosts();
  
  blogGrid.innerHTML = posts.map(post => `
    <article class="blog-card scroll-reveal">
      <div class="blog-image">📝</div>
      <div class="blog-content">
        <span class="blog-category">${post.categoria}</span>
        <h3 class="blog-title">${post.titulo}</h3>
        <p class="blog-excerpt">${post.resumo}</p>
        <div class="blog-meta">
          <span class="blog-author">${post.autor}</span>
          <span class="blog-date">${post.data}</span>
        </div>
      </div>
    </article>
  `).join('');
}

function loadDepoimentos() {
  const container = document.querySelector('.testimonials-grid');
  if (!container) return;
  
  const depoimentos = getDepoimentos();
  
  container.innerHTML = depoimentos.map(dep => `
    <div class="testimonial-card scroll-reveal">
      <div class="testimonial-stars">${'★'.repeat(dep.avaliacao)}</div>
      <p class="testimonial-text">"${dep.texto}"</p>
      <p class="testimonial-author">${dep.nome}</p>
      <p class="testimonial-signo">${dep.signo}</p>
    </div>
  `).join('');
}

// Carrega conteúdo quando necessário
if (document.querySelector('.blog-grid')) loadBlogPosts();
if (document.querySelector('.testimonials-grid')) loadDepoimentos();

console.log('🌟 Astro Mystic initialized successfully!');
