# Changelog

## [2.0.0] - 2026-04-23

### 🚀 Novas Funcionalidades
- Atualização completa para React 18 com suporte a Concurrent Features
- Migração de Material-UI v4 para MUI v5 com novo System API
- Sistema de tema customizado centralizado
- Formatação de números em pt-BR

### ♻️ Refatoração
- Migração de `@material-ui/core` para `@mui/material`
- Migração de `@material-ui/styles` para `@mui/material/styles`
- Atualização de todas as importações para MUI v5
- Remoção de StylesProvider (deprecated no MUI v5)

### 🎨 Melhorias de UX/UI
- Nova estrutura de tema com Material Design 3
- Melhor contrast de cores para acessibilidade
- Animações suaves em cards
- Melhor responsividade

### 📦 Dependências Atualizadas
- `react` ^16.13.1 → ^18.2.0
- `react-dom` ^16.13.1 → ^18.2.0
- `@material-ui/core` ^4.9.12 → `@mui/material` ^5.14.0
- `@material-ui/lab` ^4.0.0-alpha.51 → `@mui/lab` ^5.0.0-alpha.14
- `styled-components` ^5.1.0 → ^6.1.0
- `@testing-library/react` ^9.3.2 → ^14.1.2
- `@testing-library/jest-dom` ^4.2.4 → ^6.1.5

### 🔧 Novos Arquivos
- `src/commons/theme/theme.js` - Configuração centralizada do tema
- `src/commons/utils/formatNumber.js` - Utilitários de formatação
- `src/commons/constants/appConstants.js` - Constantes da aplicação
- `.env.example` - Template de variáveis de ambiente

### 📚 Documentação
- README.md completamente reescrito
- Adicionado CHANGELOG.md
- Melhor estrutura de documentação

### ✨ Melhorias Técnicas
- Melhor organização de constantes
- Reutilização de temas entre componentes
- Código mais limpo e maintível
- Melhor separação de responsabilidades

## [0.1.0] - 2023-11-10

### Inicial
- Projeto inicial com React 16
- Material-UI v4
- Dashboard COVID-19 básico
