import React from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './commons/theme/theme';
import GlobalStyle from './commons/styles/global-style'
import Main from './containers/Main'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyle />
      <Main />
    </ThemeProvider>
  );
}

export default App;
