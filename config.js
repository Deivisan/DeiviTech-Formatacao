/**
 * DeiviTech - Configuração
 *
 * O assistente do site funciona 100% local, sem integrações externas.
 */

// Configurações do site
const SITE_CONFIG = {
  whatsapp: {
    number: '5575981231019',
    defaultMessage: 'Olá DeiviTech! Vim pelo site.'
  },

  serviços: {
    formatacao: { min: 100, desc: 'Formatação completa' },
    otimizacao: { min: 25, desc: 'Otimização de sistema' },
    upgrade: { sob_consulta: true, desc: 'Upgrade SSD/RAM/etc' },
    sistemas: { sob_consulta: true, desc: 'Sistemas personalizados' }
  },

  localizacao: {
    cidade: 'Feira de Santana',
    estado: 'BA',
    atendimento: 'Domiciliar e remoto'
  },

  horarios: {
    funcionamento: 'Seg - Sex: 8h às 18h',
    resposta_whatsapp: 'Geralmente dentro de algumas horas'
  }
};

// Disponibiliza globalmente
window.SITE_CONFIG = SITE_CONFIG;