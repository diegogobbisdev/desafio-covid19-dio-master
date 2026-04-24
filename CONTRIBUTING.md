# Contribuindo para o COVID-19 Dashboard 2026

Obrigado por considerar contribuir para o COVID-19 Dashboard 2026! Este documento fornece diretrizes e instruções para contribuir com o projeto.

## Como Começar

1. **Faça um Fork** do repositório
2. **Clone** seu fork: `git clone https://github.com/seu-usuario/covid19-dio.git`
3. **Crie um branch** para sua feature: `git checkout -b feature/sua-feature`
4. **Commit** suas mudanças: `git commit -m 'Add: sua feature'`
5. **Push** para o branch: `git push origin feature/sua-feature`
6. **Abra um Pull Request**

## Padrões de Código

### Nomenclatura de Branches
- `feature/` - Para novas funcionalidades
- `fix/` - Para correções de bugs
- `docs/` - Para documentação
- `refactor/` - Para refatoração de código
- `chore/` - Para tarefas de manutenção

### Mensagens de Commit
Use o padrão Conventional Commits:
```
type(scope): subject

body

footer
```

Tipos:
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Documentação
- `style:` - Formatação
- `refactor:` - Refatoração
- `perf:` - Melhorias de performance
- `test:` - Testes
- `chore:` - Dependências, configuração

Exemplos:
```
feat(dashboard): add percentage calculations
fix(panel): resolve country selection issue
docs(readme): update installation instructions
```

## Padrões de Código

### JavaScript/React
- Use `const` e `let`, nunca `var`
- Prefira arrow functions
- Use destructuring sempre que possível
- Mantenha componentes pequenos e focados

Exemplo:
```javascript
const MyComponent = ({ title, onClick }) => {
  return (
    <div onClick={onClick}>
      {title}
    </div>
  );
};

export default MyComponent;
```

### Componentes React
- Use componentes funcionais com hooks
- Nomeie componentes com PascalCase
- Use `memo` para evitar re-renders desnecessários
- Documente props com comentários ou PropTypes

### Estilos
- Use styled-components para estilos específicos de componentes
- Use o tema centralizado para cores e espaçamento
- Siga o Material Design 3

## Testes

Antes de abrir um Pull Request:
1. Rode `npm run eslint` para verificar o estilo de código
2. Teste sua funcionalidade manualmente
3. Verifique a responsividade em diferentes tamanhos de tela

## Pull Requests

- Descreva claramente as mudanças realizadas
- Referencie issues relacionadas com `Closes #número`
- Mantenha PRs focados e pequenos quando possível
- Certifique-se de que a build passa

## Reportando Bugs

Ao reportar bugs, inclua:
- Descrição clara do problema
- Passos para reproduzir
- Comportamento esperado
- Comportamento atual
- Screenshots/videos se aplicável
- Sistema operacional e navegador

## Sugestões de Melhorias

- Descreva a melhoria de forma clara
- Explique o caso de uso
- Liste possíveis alternativas
- Forneça exemplos se possível

## Código de Conduta

Este projeto adota um Código de Conduta para garantir um ambiente inclusivo. Comportamento desrespeitoso não será tolerado.

## Questões?

Sinta-se livre para abrir uma issue para fazer perguntas ou discussões!

Obrigado por contribuir! 🎉
