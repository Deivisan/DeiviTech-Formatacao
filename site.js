/**
 * DeiviTech - Site JavaScript
 * Técnico & Analista de Sistemas
 */

// ============================================
// Inicialização
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  initCounters();
  initFAQ();
  initScrollSpy();
  initFooter();
});

// ============================================
// Animações de Reveal ao Scroll
// ============================================
function initAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  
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
  
  reveals.forEach(el => observer.observe(el));
}

// ============================================
// Contadores Animados
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      element.textContent = target + '+';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// ============================================
// FAQ Accordion
// ============================================
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question?.addEventListener('click', () => {
      // Fecha outros
      faqItems.forEach(other => {
        if (other !== item) other.classList.remove('active');
      });
      
      // Toggle atual
      item.classList.toggle('active');
    });
  });
}

// ============================================
// Scroll Spy para Nav
// ============================================
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

// ============================================
// Footer Dinâmico
// ============================================
function initFooter() {
  // Ano atual
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
  
  // Timestamp
  const timestampEl = document.getElementById('timestamp');
  if (timestampEl) {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    timestampEl.textContent = `${pad(now.getDate())}/${pad(now.getMonth()+1)}/${now.getFullYear()} às ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }
}

// ============================================
// Assistente por palavra-chave (FAQ) - DeiviTech
// ============================================
class DeiviTechAssistant {
  constructor() {
    this.chatWindow = document.getElementById('chatWindow');
    this.chatInput = document.getElementById('chatInput');
    this.chatSubmit = document.getElementById('chatSubmit');
    
    if (this.chatWindow) {
      this.init();
    }
  }
  
  init() {
    this.chatSubmit?.addEventListener('click', () => this.sendMessage());
    this.chatInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });
  }
  
  addMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `message ${type}`;
    msg.textContent = text;
    this.chatWindow.appendChild(msg);
    this.chatWindow.scrollTop = this.chatWindow.scrollHeight;
  }
  
  async sendMessage() {
    const text = this.chatInput.value.trim();
    if (!text) return;
    
    this.addMessage(text, 'user');
    this.chatInput.value = '';
    
    // Loading
    this.addMessage('Pensando... 🤔', 'assistant');
    
    // Resposta do FAQ
    try {
      const response = await this.getAIResponse(text);
      const lastMsg = this.chatWindow.querySelector('.message.assistant:last-child');
      if (lastMsg) {
        lastMsg.textContent = response;
      }
    } catch (error) {
      const lastMsg = this.chatWindow.querySelector('.message.assistant:last-child');
      if (lastMsg) {
        lastMsg.textContent = 'Desculpe, tive um problema. Tente novamente ou mande uma mensagem direta no WhatsApp.';
      }
    }
  }
  
  async getAIResponse(input) {
    return this.getLocalResponse(input);
  }

  getLocalResponse(input) {
    const lower = input.toLowerCase();

    if (lower.includes('lent') || lower.includes('devagar') || lower.includes('lento')) {
      return 'Lentidão no PC geralmente é causada por: HD cheio, pouco espaço livre, muitos programas na inicialização, pouca RAM ou atualizações pendentes. Na DeiviTech a formatação é feita com método próprio: você escolhe o que quer no sistema, eu preparo a instalação sob medida, aplico otimizações e deixo o PC mais rápido sem perder funcionalidades que você precisa. Quer ver qual forma faz mais sentido para o seu uso?';
    }

    if (lower.includes('tela azul') || lower.includes('bsod') || lower.includes('erro')) {
      return 'Tela azul pode indicar problema de hardware, drivers ou atualização conflitante. Faço diagnóstico primeiro, indico as opções claras e só depois executo o que você aprovou.';
    }

    if (lower.includes('não liga') || lower.includes('desliga') || lower.includes('deslig')) {
      return 'PC que não liga ou desliga sozinho pode ter causa em fonte, placa-mãe, superaquecimento ou RAM mal encaixada. Faço diagnóstico técnico, explico o que está acontecendo e você decide o melhor caminho.';
    }

    if (lower.includes('vírus') || lower.includes('malware') || lower.includes('travando') || lower.includes('trav')) {
      return 'Vírus e malwares causam lentidão e risco aos dados. Na DeiviTech uso método próprio de limpeza e formatação limpa: backup primeiro, remoção da sujeira, sistema reinstalado do zero e ajustes finais conforme o que você usa no dia a dia.';
    }

    if (lower.includes('upgrade') || lower.includes('ssd') || lower.includes('ram') || lower.includes('memória') || lower.includes('memoria') || lower.includes('placa')) {
      return 'Upgrade pode deixar o PC muito mais rápido, mas depende do seu uso. Posso indicar SSD, RAM ou ajustes mais certeiros para seu orçamento e necessidade, depois executo a instalação e verifico o resultado.';
    }

    if (lower.includes('formata') || lower.includes('windows') || lower.includes('reinst')) {
      return 'Faço formatação com método próprio: você escolhe o sistema e os programas que quer ter; eu preparo tudo, faço backup seguro, reinstalo, configuro drivers e otimizo o sistema para o seu uso. Quer agendar ou tirar dúvidas pelo WhatsApp?';
    }

    if (lower.includes('preço') || lower.includes('quanto') || lower.includes('custo') || lower.includes('valor')) {
      return 'Meus serviços começam em R$ 25 (otimização) e R$ 100 (formatação completa). Upgrade de hardware é sob consulta, pois depende do equipamento e peça. Quer um orçamento específico? Me descreva o problema.';
    }

    if (lower.includes('whatsapp') || lower.includes('contato') || lower.includes('falar') || lower.includes('agendar')) {
      return 'Pode me chamar no WhatsApp! (75) 98123-1019. É mais rápido para agendar, explicar o problema e receber orientação personalizada.';
    }

    if (lower.includes('notebook') || lower.includes('laptop')) {
      return 'Atendo notebooks também: limpeza interna, troca de pasta térmica, upgrade de SSD/RAM, formatação e diagnósticos específicos para notebook.';
    }

    if (lower.includes('celular') || lower.includes('smartphone') || lower.includes('android') || lower.includes('iphone')) {
      return 'Celulares fazem parte do atendimento: manutenção básica, otimização Android e apps personalizados para o seu uso.';
    }

    return 'Entendi sua dúvida! Para te ajudar melhor, me conta: qual é o modelo do seu PC ou notebook? E há quanto tempo está com esse problema? Assim posso orientar você com precisão.';
  }
}

// Inicializa chat se existir
if (document.getElementById('chatWindow')) {
  new DeiviTechAI();
}

// ============================================
// Utilitários
// ============================================

// Smooth scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Log para debug
console.log('DeiviTech - Site carregado com sucesso!');