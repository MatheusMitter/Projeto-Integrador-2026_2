# StockEasy — Identidade Visual

> **Situação:** identidade definida em 19/10/2026 e linguagem das telas definida em 10/11/2026; **aplicada no aplicativo**. O protótipo navegável ainda mostra o visual anterior.

## Visão geral

O StockEasy é o controle de estoque do pequeno comércio de qualquer ramo, inclusive de quem está começando. O visual deve comunicar:

- **Organização**: tudo no lugar, sem poluição.
- **Controle**: o comerciante sabe o que tem e o que falta.
- **Facilidade**: quem nunca usou um sistema entende na primeira vez.

O azul é a identidade da marca, mas aparece **em detalhes e nas ações principais**, nunca em excesso. A base da interface é clara e neutra, com o fundo um tom abaixo dos cards; o azul muda de tom conforme a função.

---

## Logo

![Logo horizontal](identidade-visual/logo-horizontal.svg)

O símbolo é um quadrado dividido por uma linha em S: `#2450D6` em cima, `#0E1E4A` embaixo. O nome é "StockEasy" em Sora 700, já convertido em desenho: "Stock" em `#0E1E4A` e "Easy" em `#2450D6`.

Sobre fundo escuro, o símbolo continua igual e só a palavra muda: "Stock" em `#F7F9FB` e "Easy" em `#6B8CF0`, um tom mais claro do mesmo azul.

As cores do logo são fixas e não seguem a paleta da interface.

| Arquivo | Quando usar |
|---|---|
| [`logo-horizontal.svg`](identidade-visual/logo-horizontal.svg) | Versão padrão, sobre fundo claro |
| [`logo-empilhado.svg`](identidade-visual/logo-empilhado.svg) | Espaço quadrado: capa, tela de abertura |
| [`logo-horizontal-fundo-escuro.svg`](identidade-visual/logo-horizontal-fundo-escuro.svg) e [`logo-empilhado-fundo-escuro.svg`](identidade-visual/logo-empilhado-fundo-escuro.svg) | Sobre o Fundo escuro `#080E1B`. Não usar sobre Azul-noite: a metade de baixo do símbolo some |
| [`icone-arredondado.svg`](identidade-visual/icone-arredondado.svg) | Símbolo sozinho: login, documentos, apresentações |
| [`icone.svg`](identidade-visual/icone.svg) e [`icone-android-adaptativo.svg`](identidade-visual/icone-android-adaptativo.svg) | Ícone do aplicativo (o sistema recorta os cantos) |

- **Tamanho mínimo:** símbolo com 16 px; logo horizontal com 120 px de largura.
- **Área livre:** pelo menos 1/4 da altura do símbolo em volta do logo.
- **Não fazer:** trocar as cores, girar, esticar, contornar, aplicar sombra ou degradê, reescrever o nome com outra fonte.

---

## Paleta de cores

### Azuis — a identidade

Cada tom tem uma função fixa. Variar o tom dá estilo; variar sem regra deixa o app desorganizado.

| Nome | HEX | RGB | Uso |
|---|---|---|---|
| **Azul-noite** | `#002242` | 0, 34, 66 | Resumo em destaque, seletor de Entrada e Saída, aba ativa, filtro escolhido |
| **Azul-profundo** | `#144774` | 20, 71, 116 | Botão principal, botão flutuante (+), links |
| **Azul-aço** | `#336FA5` | 51, 111, 165 | Aviso de informação, situação Excesso |
| **Azul-médio** | `#4E8BB8` | 78, 139, 184 | Contorno de foco |
| **Azul-ciano** | `#37A5C8` | 55, 165, 200 | Gráficos |
| **Azul-lagoa** | `#4EB1D1` | 78, 177, 209 | Gráficos |
| **Azul-céu** | `#61BBD8` | 97, 187, 216 | Gráficos |
| **Azul-névoa** | `#6FADD2` | 111, 173, 210 | Gráficos |
| **Azul-gelo** | `#8BC9DD` | 139, 201, 221 | Gráficos |
| **Azul-bruma** | `#9ECAE3` | 158, 202, 227 | Legenda sobre Azul-noite |
| **Azul-claro** | `#ADD8E6` | 173, 216, 230 | Gráficos, destaque sobre Azul-noite |

### Neutros — a base

| Nome | HEX | RGB | Uso |
|---|---|---|---|
| **Fundo** | `#D3DEE9` | 211, 222, 233 | Fundo das telas; divisória dentro do card; trilho da barrinha de nível |
| **White Lilac** | `#F7F9FB` | 247, 249, 251 | Cards, itens de lista, campos, barra de abas, texto sobre fundo escuro |
| **Borda de campo** | `#7D8AA3` | 125, 138, 163 | Contorno de campo, busca, filtro e botão secundário; risco do mínimo na barrinha |
| **Preto suave** | `#111A2E` | 17, 26, 46 | Texto principal, botão comum, círculo do ícone dos avisos |
| **Texto suave** | `#4A5670` | 74, 86, 112 | Legendas, placeholder, aba inativa |
| **Fundo escuro** | `#080E1B` | 8, 14, 27 | Reservado para um futuro modo escuro |

Branco puro (`#FFFFFF`) e preto puro (`#000000`) não são usados na interface.

### Situação do estoque e movimentação

| Nome | HEX | Uso |
|---|---|---|
| **Crítico** | `#CF3A3A` | Barrinha e barra lateral de Crítico, aro do aviso de erro |
| **Baixo** | `#9F6500` | Barrinha e barra lateral de Baixo e de validade, aro do aviso de atenção |
| **OK** | `#12804F` | Barrinha de OK, aro do aviso de sucesso |
| **Excesso** | `#336FA5` | Barrinha de Excesso (Azul-aço) |
| **Texto de Baixo** | `#7A4D00` | Palavra "Baixo" e texto de validade ("Vence em 5 dias") |
| **Entrada** | `#0D6B41` | Texto de entrada e de OK, quando escritos em cor |
| **Saída / perigo** | `#A12A2A` | Palavra "Crítico", texto de saída e de erro, botões de excluir, desativar e sair |

Os quatro primeiros tons são para desenho (barrinha, aro, barra lateral). Para escrever, valem os três últimos, que passam no contraste tanto no card quanto no fundo. Situação e movimentação sempre levam a palavra ou a seta junto da cor.

---

## Hierarquia

```text
Tela: Fundo (#D3DEE9)
└── Card: White Lilac (#F7F9FB), sem contorno e sem sombra
    ├── Texto: Preto suave (#111A2E) · legenda: Texto suave (#4A5670)
    ├── Link: Azul-profundo (#144774)
    └── Divisória e trilho: #D3DEE9
Campo, busca e filtro: White Lilac, contorno #7D8AA3 (foco: Azul-médio)
Resumo em destaque, seletor e aba ativa: Azul-noite (#002242), texto White Lilac
```

O card é sempre mais claro que o fundo: o que é mais claro parece mais perto.

---

## Botões

| Tipo | Fundo | Texto | Onde |
|---|---|---|---|
| **Principal** | Azul-profundo `#144774` | White Lilac | Entrar, Criar conta, Recuperar senha, Registrar entrada, Registrar saída, botão flutuante (+) |
| **Comum** | Preto suave `#111A2E` | White Lilac | Salvar, Ir para produtos, Saída no detalhe do produto |
| **Secundário** | White Lilac, contorno `#7D8AA3` | Preto suave | Cancelar, Voltar, Trocar, Compartilhar relatório, Entrada no detalhe do produto |
| **Texto** | Transparente | Azul-profundo | Esqueci a senha, Já tenho conta, Editar produto |
| **Perigo** | Transparente, contorno `#A12A2A` | `#A12A2A` | Excluir fornecedor, Desativar produto, Sair |

Uma ação principal por tela. Altura mínima de 48 px, cantos de 16 px. O botão de registrar leva o ícone da seta num quadrado White Lilac à direita.

---

## Componentes

- **Resumo em destaque:** Azul-noite, cantos de 22 px, legenda em Azul-bruma e valor em Sora. No Início leva a linha em S do logo ao fundo, só o traço, em `#0C3560`: é o único lugar das telas internas em que a marca aparece sem texto (no login, ela é o fundo). Em Relatórios, o mesmo resumo aparece sem a marca.
- **Cartões de resumo (Críticos, Vencendo):** White Lilac, com uma barra de 4 px na lateral, na cor da situação, e o número grande.
- **Filtros da lista:** White Lilac com contorno `#7D8AA3`, cantos de 12 px, com a quantidade ao lado do nome. O escolhido fica em Azul-noite, com texto White Lilac em negrito e a quantidade em Azul-bruma.
- **Seletor de Entrada e Saída:** trilho em Azul-noite. A opção escolhida fica em White Lilac com texto Azul-noite em negrito; a outra, em Azul-bruma. Muda o fundo, a cor e o peso, não só a cor.
- **Item da lista de produtos:** card White Lilac, sem miniatura. Nome em cima, barrinha de nível com a palavra da situação embaixo, quantidade grande à direita.
- **Barrinha de nível:** trilho de 4 px em `#D3DEE9`, preenchido na cor da situação. A barra cheia vale três vezes o estoque mínimo, e um risco em `#7D8AA3` marca o mínimo, a um terço. Até o risco é Crítico; até a metade, Baixo; daí até o fim, OK; passou do fim, Excesso. É a mesma regra que classifica o estoque. Ao lado vai a palavra em maiúsculas pequenas: "Crítico" em `#A12A2A`, "Baixo" em `#7A4D00`, "OK" e "Excesso" em Texto suave. A validade ("Vence em 5 dias") fica numa linha própria, em `#7A4D00`. Produto sem mínimo cadastrado mostra só a palavra.
- **Avisos:** card White Lilac com título em negrito e uma frase. À esquerda, um círculo Preto suave de 34 px, com aro de 2 px na cor do tipo e um sinal White Lilac: "i" com aro Azul-aço para informação, "!" com aro Baixo para atenção, "✓" com aro OK para sucesso, "×" com aro Crítico para erro. O sinal muda de forma, então o tipo não depende da cor.
- **Leitor de código:** fora da moldura, um véu de Preto suave a 60% (`rgba(17, 26, 46, 0.6)`) sobre a câmera.
- **Barra de abas:** White Lilac. A aba ativa tem o ícone em White Lilac sobre uma base Azul-noite e o rótulo em Azul-noite negrito; as outras ficam em Texto suave.

---

## Telas

- **Cabeçalho:** nas telas das abas, o título fica à esquerda, direto sobre o fundo, com uma legenda opcional embaixo. Nas telas com voltar, a seta fica à esquerda, o título ao lado e a ação, quando houver, à direita. A altura é a mesma em todas: 56 px.
- **Margens:** 14 px nas laterais; 8 px entre itens de lista; 14 px entre blocos; 20 px entre seções. Em tela grande, o conteúdo tem no máximo 480 px de largura e fica centralizado.
- **Botão principal:** um por tela, preso no fim, acima da barra de abas, de margem a margem. Em listas, a ação de cadastrar é o botão flutuante (+), no canto de baixo à direita.
- **Ordem do conteúdo:** resumo, depois ação ou filtro, depois a lista.
- **Telas de acesso:** o login fica num card White Lilac sobre o fundo de marca; Criar conta e Recuperar senha usam o cabeçalho com voltar, sobre o fundo. Em tela grande, o conteúdo das três fica centralizado, com no máximo 480 px.
- **Carregando:** indicador no centro, com uma frase.
- **Lista vazia:** ícone, uma frase e, quando fizer sentido, um botão para a primeira ação.
- **Erro de tela:** aviso de erro com o botão "Tentar novamente".
- **Erro de campo:** contorno do campo em `#A12A2A`, com 1,5 px, e a mensagem embaixo, na mesma cor.

---

## Contraste (WCAG 2.1 AA)

### Aprovadas para texto (mínimo 4,5:1)

| Texto | Fundo | Contraste | Uso |
|---|---|---|---|
| Preto suave | White Lilac | 16,4:1 | Texto em cards |
| Preto suave | Fundo | 12,7:1 | Título sobre o fundo |
| Texto suave | White Lilac | 7,0:1 | Legendas em cards, aba inativa |
| Texto suave | Fundo | 5,4:1 | Legendas sobre o fundo |
| White Lilac | Preto suave | 16,4:1 | Botão comum, sinal dos avisos |
| White Lilac | Azul-profundo | 9,1:1 | Botão principal |
| Azul-profundo | White Lilac | 9,1:1 | Links em cards |
| Azul-profundo | Fundo | 7,0:1 | Links sobre o fundo |
| White Lilac | Azul-noite | 15,2:1 | Resumo, seletor, aba ativa, filtro escolhido |
| Azul-bruma | Azul-noite | 9,2:1 | Legenda sobre Azul-noite |
| `#A12A2A` | White Lilac | 6,9:1 | Crítico, erro, saída, perigo |
| `#A12A2A` | Fundo | 5,3:1 | Erro e perigo sobre o fundo |
| `#7A4D00` | White Lilac | 6,9:1 | Baixo, validade |
| `#7A4D00` | Fundo | 5,3:1 | Baixo sobre o fundo |
| `#0D6B41` | White Lilac | 6,2:1 | Entrada |
| `#0D6B41` | Fundo | 4,8:1 | Entrada sobre o fundo |

### Só para desenho: ícone, contorno, barrinha e aro (mínimo 3:1)

| Cor | Fundo | Contraste |
|---|---|---|
| Borda de campo | White Lilac | 3,3:1 |
| Azul-médio | White Lilac | 3,5:1 |
| Crítico `#CF3A3A` | White Lilac | 4,6:1 |
| Baixo `#9F6500` | White Lilac | 4,6:1 |
| OK `#12804F` | White Lilac | 4,7:1 |
| Azul-aço | White Lilac | 5,0:1 |
| Aro dos avisos | Círculo Preto suave | 3,3 a 3,6:1 |

### Proibidas

| Texto | Fundo | Contraste | Motivo |
|---|---|---|---|
| Azul-aço | Fundo | 3,9:1 | Por isso os links usam Azul-profundo |
| Crítico `#CF3A3A` ou OK `#12804F` | Fundo | 3,6:1 | Para escrever, use `#A12A2A` e `#0D6B41` |
| White Lilac | Azul-ciano, Azul-lagoa, Azul-céu, Azul-névoa, Azul-gelo, Azul-bruma, Azul-claro | 1,4 a 2,7:1 | Texto claro sobre azul claro não se lê; use Preto suave |
| Qualquer azul claro | White Lilac ou Fundo | abaixo de 3:1 | Azul claro não vira texto sobre fundo claro |

---

## Letras

Títulos e números usam a Sora, a letra do logo, nos pesos 600 e 700. O restante usa a fonte do sistema (Roboto no Android).

| Estilo | Letra | Tamanho | Peso |
|---|---|---|---|
| Valor do resumo em destaque | Sora | 30 px | 700 |
| Título da tela e número de resumo | Sora | 26 px | 700 |
| Quantidade na lista | Sora | 20 px | 600 |
| Título com voltar | Sora | 18 px | 700 |
| Botão | Sora | 16 px | 600 |
| Título de seção | Sora | 15 px | 600 |
| Corpo e nome do item | Sistema | 15 px | 400 / 600 |
| Rótulo e legenda | Sistema | 13 px | 700 / 400 |
| Palavra de situação e aba | Sistema | 11 px | 700 |

Nada abaixo de 11 px.

---

## Cantos, espaço e ícones

- **Cantos:** 12 px nos filtros, na miniatura, na moldura do leitor de código e na base da aba ativa; 16 px em cards, itens, campos, botões e avisos; 22 px no resumo em destaque e no card do login.
- **Espaço:** 4, 8, 14, 20 e 28 px. Margem lateral das telas: 14 px.
- **Toque:** tudo que se toca tem pelo menos 48 px de altura.
- **Sombra:** só no resumo em destaque, no botão principal, no botão flutuante e no card do login. Cards não têm sombra nem contorno: separam-se por serem mais claros que o fundo.
- **Ícones:** Ionicons, de 18 a 24 px, na cor do texto ao lado; 28 px no botão flutuante e 40 px no estado de lista vazia.
