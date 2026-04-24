/**
 * Constantes da aplicação
 */

export const APP_CONFIG = {
  APP_NAME: 'COVID-19 Dashboard 2026',
  APP_VERSION: '2.0.0',
  LAST_UPDATED: '2026-04-23',
};

export const API_CONFIG = {
  BASE_URL: 'https://covid19-dio-api.vercel.app/api',
  ENDPOINTS: {
    COUNTRY: '/country',
  },
};

export const MESSAGES = {
  LOADING: 'Carregando dados...',
  ERROR: 'Erro ao carregar dados. Tente novamente.',
  SHARE_SUCCESS: 'Dados compartilhados com sucesso!',
  COPY_SUCCESS: 'Informações copiadas para a área de transferência!',
};

export const DASHBOARD_LABELS = {
  TOTAL_CASES: 'Total de casos',
  TODAY_DEATHS: 'Óbitos hoje',
  TODAY_CASES: 'Casos hoje',
  TOTAL_DEATHS: 'Total de mortos',
  RECOVERED: 'Total de recuperados',
};

export const COLORS = {
  CASES: '#5d78ff',
  TODAY_DEATHS: '#F7B829',
  TODAY_CASES: '#000',
  DEATHS: '#E95078',
  RECOVERED: '#67C887',
};
