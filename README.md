# Backend com JavaScript: do zero ao primeiro emprego

Repositório de estudo de uma pessoa aprendendo backend com JavaScript (Node.js) do zero, ao longo de 24 semanas. O objetivo do projeto é **aprender sem precisar pagar por uma IA**, usando os planos gratuitos, e deixar o processo documentado para que outras pessoas possam seguir o mesmo caminho.

## Como funciona o estudo

O estudo usa duas IAs com papéis diferentes:

- **Instrutora:** apresenta a teoria, organiza o conteúdo, propõe exercícios, revisa o código e registra o progresso.
- **Tutora:** acompanha a resolução dos exercícios, ajudando no raciocínio sem entregar a resposta.

O arquivo [`CONTEXTO.md`](CONTEXTO.md) guarda o plano, os acordos de trabalho e o progresso. Para continuar o estudo em uma conversa nova, anexe esse arquivo e peça para a IA ler o contexto e continuar.

## Transparência sobre o uso de IA

Todo exercício deste repositório conta como feito **com auxílio**, a menos que esteja indicado o contrário. O status de cada dia no `CONTEXTO.md` diferencia: **apresentado**, **concluído com ajuda** e **demonstrado com autonomia**. Os arquivos aqui são tentativas de quem está aprendendo, não gabarito.

## Estrutura

```
fase-1/
├── CONTEXTO.md
├── README.md
├── semana-1/          # variáveis, loops, funções, arrays, objetos, módulos, erros, assincronismo
├── semana-2/
│   ├── dia2/          # guia do Exercism (README.md)
│   ├── dia3/          # leituras e experimentos
│   ├── dia4/          # projeto biblioteca (persistência em JSON)
│   └── dia5/
└── semana-3/
    ├── dia1/          # reduce
    ├── dia2/          # closures
    ├── dia3/          # RegEx
    └── dia4/          # servidor HTTP com Node puro
```

## Progresso

| Semana | Tema | Status |
|---|---|---|
| 1 | Fundamentos de JavaScript e assincronismo | Conteúdo entregue; revisão de código parcial |
| 2 | Consolidação: Exercism, projeto biblioteca, checkpoint | Concluída, com pendências registradas |
| 3 | `reduce`, closures, RegEx, HTTP com Node puro | Em andamento (Dias 1 a 3 concluídos) |
| 4 em diante | Express, banco de dados, autenticação, projeto final | A fazer |

O detalhe de cada dia, incluindo lacunas e pendências, está no `CONTEXTO.md`.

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
4. Faça os exercícios por conta própria antes de pedir ajuda, e registre o que fez com ajuda e o que fez sozinho.
