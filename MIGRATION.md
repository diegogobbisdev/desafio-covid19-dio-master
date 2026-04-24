# Guia de Migração - v0.1.0 para v2.0.0

Este guia ajuda no processo de atualização do COVID-19 Dashboard de v0.1.0 (React 16 + Material-UI v4) para v2.0.0 (React 18 + MUI v5).

## Principais Mudanças

### 1. Dependências Atualizadas

**Antes (v0.1.0):**
```json
{
  "react": "^16.13.1",
  "react-dom": "^16.13.1",
  "@material-ui/core": "^4.9.12",
  "@material-ui/lab": "^4.0.0-alpha.51",
  "styled-components": "^5.1.0"
}
```

**Depois (v2.0.0):**
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "@mui/material": "^5.14.0",
  "@mui/lab": "^5.0.0-alpha.14",
  "@emotion/react": "^11.11.0",
  "@emotion/styled": "^11.11.0",
  "styled-components": "^6.1.0"
}
```

### 2. Importações - Material-UI → MUI

**Antes:**
```javascript
import Button from '@material-ui/core/Button'
import { StylesProvider } from '@material-ui/styles'
```

**Depois:**
```javascript
import Button from '@mui/material/Button'
import { ThemeProvider } from '@mui/material/styles'
```

### 3. Aplicação do Tema

**Antes (v0.1.0):**
```javascript
import { StylesProvider } from '@material-ui/styles'
import { CssBaseline } from '@material-ui/core'

function App() {
  return (
    <StylesProvider injectFirst>
      <CssBaseline />
      <GlobalStyle />
      <Main />
    </StylesProvider>
  )
}
```

**Depois (v2.0.0):**
```javascript
import { CssBaseline, ThemeProvider } from '@mui/material'
import theme from './commons/theme/theme'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyle />
      <Main />
    </ThemeProvider>
  )
}
```

### 4. Tema Centralizado

Um novo sistema de tema foi criado em `src/commons/theme/theme.js`:

```javascript
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: { main: '#5d78ff' },
    // ... mais configurações
  }
})
```

### 5. PropTypes

Material-UI v4 incluía PropTypes por padrão. No MUI v5, você pode precisar instalar separadamente:

```bash
npm install prop-types
```

## Passos de Migração

### 1. Instalar Novas Dependências
```bash
npm install react@18 react-dom@18
npm install @mui/material @mui/lab @emotion/react @emotion/styled
npm remove @material-ui/core @material-ui/lab
```

### 2. Atualizar Importações
Substitua todas as importações:
```
@material-ui/core → @mui/material
@material-ui/lab → @mui/lab
@material-ui/styles → @mui/material/styles
```

### 3. Atualizar Componentes
- Remova `StylesProvider`
- Adicione `ThemeProvider`
- Use `createTheme()` em vez de `createMuiTheme()`

### 4. Adicionar Emotion
MUI v5 usa Emotion por padrão. Instale as dependências:
```bash
npm install @emotion/react @emotion/styled
```

## Breaking Changes

1. **StylesProvider removido** - Use `ThemeProvider`
2. **JSS substituído por Emotion** - Melhor performance
3. **sx prop disponível** - Novo sistema de styling
4. **Componentes Labs** - Agora em `@mui/lab`

## Novos Recursos Disponíveis

1. **sx prop** - Styling inline com tema:
```javascript
<Box sx={{ color: 'primary.main', p: 2 }} />
```

2. **Sistema de Grid melhorado** - Breakpoints mais intuitivos

3. **Melhor TypeScript support** - Tipos nativos do TypeScript

4. **Paleta melhorada** - Mais opções de cores

## Testando a Migração

1. Execute: `npm run eslint`
2. Execute: `npm run start`
3. Verifique se não há erros no console
4. Valide a UI em diferentes navegadores

## Suporte

Para mais informações:
- [Documentação MUI](https://mui.com/migration/migration-v4/)
- [React 18 Upgrade Guide](https://react.dev/blog/2022/03/29/react-v18)
- [Styled Components v6](https://styled-components.com/)

## Problemas Comuns

### Erro: "Cannot find module '@material-ui/core'"
**Solução:** Atualize todas as importações para `@mui/material`

### Estilo não aplicado
**Solução:** Certifique-se de que `@emotion/react` e `@emotion/styled` estão instalados

### TypeScript errors
**Solução:** Instale types se necessário: `npm install --save-dev @types/react@18`

## Checklist de Migração

- [ ] Atualizar package.json
- [ ] Executar `npm install`
- [ ] Atualizar App.js com ThemeProvider
- [ ] Atualizar todas as importações de componentes
- [ ] Testar aplicação localmente
- [ ] Executar linter
- [ ] Testar em produção
- [ ] Atualizar documentação

Obrigado por atualizar para v2.0.0! 🎉
