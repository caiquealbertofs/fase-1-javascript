# Backend com JavaScript: do zero ao primeiro emprego

Repositório de estudo de backend com JavaScript (Node.js), feito do zero ao longo de 24 semanas com ajuda de IA (uma como instrutora, outra como tutora), usando planos gratuitos. O processo fica documentado para que outras pessoas possam seguir o mesmo caminho. Os arquivos são tentativas de quem está aprendendo, não gabarito.

## Como funciona o estudo

- **Instrutora:** apresenta a teoria, propõe exercícios, revisa o código e registra o progresso.
- **Tutora:** acompanha a resolução dos exercícios, ajudando no raciocínio sem entregar a resposta.

O arquivo [`CONTEXTO.md`](CONTEXTO.md) guarda o plano, os acordos de trabalho e o progresso. Para continuar em uma conversa nova, anexe esse arquivo e peça para a IA ler o contexto e continuar.

## Conteúdo

### `semana-1/`: fundamentos de JavaScript

| Pasta | Conteúdo |
|---|---|
| `dia1/` | Variáveis (`var`, `let`, `const`), tipos de dados, template literals, operador ternário, condicionais |
| `dia2/` | Loops (`for`, `while`), funções e arrow functions. Projeto: calculadora de gorjeta |
| `dia3/` | Arrays e objetos, `map`/`filter`/`find`/`reduce`, destructuring, spread. Projeto: sistema de notas |
| `dia4/` | Módulos (CommonJS), erros customizados e `try/catch`, Git. Calculadora modularizada |
| `dia5/` | Assincronismo: callbacks, Promises e `async/await`, `fetch`. Projeto: buscador de CEP |

### `semana-2/`: consolidação

| Pasta | Conteúdo |
|---|---|
| `dia2/` | Guia do Exercism ([`README.md`](semana-2/dia2/README.md)) |
| `dia3/` | Leituras e experimentos sobre métodos de string, array e operadores |
| `dia4/` | Projeto biblioteca com persistência em arquivo JSON |
| `dia5/` | Checkpoint de fundamentos e `agruparPor` |

### `semana-3/`

| Pasta | Conteúdo |
|---|---|
| `dia1/` | `reduce` |
| `dia2/` | Funções de ordem superior e closures |
| `dia3/` | RegEx básico |
| `dia4/` | Servidor HTTP com Node puro |

## Convenções

- **Commits:** `feat:` para código novo, `docs:` para documentação, `fix:` para correções e `refactor:` para melhorias sem mudar o comportamento.
- **Idioma:** até a Semana 3, Dia 3, o código está em português. **A partir da Semana 3, Dia 4, o código é escrito em inglês** (nomes, comentários, mensagens e commits). Os arquivos antigos não são renomeados. As explicações e este README continuam em português.

## Como rodar

Os exercícios usam Node.js puro, sem dependências externas:

```bash
node caminho/do/arquivo.js
node --watch caminho/do/arquivo.js   # reinicia a cada alteração (útil para servidores)
```

Ambiente usado: Windows com WSL2 (Ubuntu), VS Code, Node.js v24, Git e GitHub CLI.

## Exercism

Os exercícios do Exercism são feitos fora deste repositório. O guia de instalação e do fluxo de trabalho está em [`semana-2/dia2/README.md`](semana-2/dia2/README.md).

## Quero seguir o mesmo caminho

1. Monte o ambiente (Node.js, Git, VS Code).
2. Leia o `CONTEXTO.md` para entender o plano e a metodologia.
3. Abra uma conversa com uma IA, anexe o `CONTEXTO.md` e substitua a seção "Sobre o aluno atual" pelos seus dados.
4. Faça os exercícios por conta própria antes de pedir ajuda.
