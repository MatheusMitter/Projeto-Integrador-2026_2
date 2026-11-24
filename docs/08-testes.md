# Verificação e Testes — StockEasy

**Projeto Integrador · ADS 2026/2 · PUC Goiás**
**Equipe:** StockEasy · **Entrega:** N2 — 07 a 11/12/2026
**Versão:** 1.0 — 24/11/2026

Atende ao item 3 da composição da N2 (Seção 8.2 do documento norteador) e à Seção 6.3: roteiro de testes funcionais com resultado esperado e resultado obtido, sessões de usabilidade e defeitos registrados com severidade e acompanhados até a correção ou a justificativa.

---

## 1. Ambiente

| Item | Valor |
| --- | --- |
| Versão testada | A preencher na execução (commit do ramo) |
| Data da execução | A preencher na execução |
| Aparelho | Emulador Android (AVD `Capsula_API37`, Android 17, 1080 × 2400, 420 dpi), com o APK de release |
| Servidor | Retaguarda publicada em homologação (`api/`, Spring Boot e PostgreSQL) |
| Dados de partida | Carga de exemplo que o aplicativo cria na primeira abertura: 5 produtos, 3 fornecedores e duas contas |
| Contas | As de exemplo (`proprietario@stockeasy.com` e `operador@stockeasy.com`, descritas no [`README`](../README.md)) e contas de teste criadas no servidor, no formato `teste-<dia><mês>-<n>@exemplo.com` |

"Carga inicial", nas pré-condições, quer dizer o aplicativo recém-instalado ou com os dados apagados, antes de qualquer uso.

---

## 2. Fluxos principais e cobertura

Os fluxos principais são os que a documentação declara: os fluxos navegáveis do [`04-prototipo.md`](04-prototipo.md) e os grupos de requisitos da Seção 5 do [`01-documento-de-projeto.md`](01-documento-de-projeto.md).

| Fluxo | Nome | Declarado em | Requisitos |
| --- | --- | --- | --- |
| FP1 | Primeiro uso e acesso: criar conta, entrar, sair, pedir recuperação de senha | `04` "Primeiro uso"; `01` §5.1 | R1, R2 |
| FP2 | Perfis e permissões: o que o Operador não vê (RN01) | `01` §5.1 e §7 | R2, R4 |
| FP3 | Manter produtos: cadastrar (manual e por código de barras), buscar e filtrar, editar, desativar | `01` §5.2 | R3, R7, R8, R9 |
| FP4 | Manter fornecedores: criar, editar, excluir com checagem de vínculo | `04` "Manter fornecedores"; `01` §5.3 | R3 |
| FP5 | Registrar entrada e saída, com previsão do saldo | `04` "Registrar venda"; `01` §5.4 | R4 |
| FP6 | Responder a alerta: de produto crítico ou perto de vencer até a reposição; notificações | `04` "Responder a alerta de falta"; `01` §5.5 | R4, R8, R9 |
| FP7 | Consultar desempenho: painel e relatórios por período | `04` "Consultar desempenho"; `01` §5.6 | R9 |
| FP8 | Usar sem internet e sincronizar quando ela volta | `01` §5.7 | R5, R6, R10 |

Além dos fluxos, há dois grupos de casos: estados e acessibilidade (R10 e R11) e verificações por inspeção (R12, R13 e R14), que não são fluxos do aplicativo.

**Cobertura dos requisitos do documento norteador (Seção 5)**

| Requisito | Casos |
| --- | --- |
| R1 — Telas | CT-07 |
| R2 — Autenticação e perfis | CT-01 a CT-06, CT-08 |
| R3 — Cadastros completos | CT-12, CT-13, CT-22, CT-24, CT-25 a CT-29 |
| R4 — Regras de negócio não triviais | CT-08 a CT-11 (RN01), CT-30 (RN06), CT-31 e CT-33 (RN07), CT-24 e CT-27 (RN12), CT-26 (RN13) |
| R5 — Persistência local | CT-40, CT-43 |
| R6 — Persistência remota e sincronização | CT-01, CT-41, CT-42 |
| R7 — Serviço externo | CT-16, CT-17 |
| R8 — Recurso nativo | CT-18, CT-19, CT-35, CT-36 |
| R9 — Consulta e visão consolidada | CT-20, CT-21, CT-37, CT-38, CT-39 |
| R10 — Tratamento de erros e estados | CT-13, CT-17, CT-44, CT-45 |
| R11 — Usabilidade e acessibilidade | CT-46, CT-47 |
| R12 — Arquitetura em camadas | CT-48 |
| R13 — Versionamento | CT-49 |
| R14 — Pacote instalável | CT-50 |

---

## 3. Roteiro

Cada caso traz o que ele cobre, a pré-condição e os passos, o resultado esperado e o resultado obtido. A situação é `Passou`, `Falhou (D-nn)`, com o número do defeito da seção 4, ou `Não executado`, com o motivo.

### 3.1 FP1 — Primeiro uso e acesso

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-01 | R2 · R6 · RF01 · FP1 | Carga inicial; internet ligada; servidor acordado.<br>1. Na tela Entrar, tocar em "Não tem conta? Criar conta".<br>2. Preencher nome, um e-mail de teste nunca usado, senha e confirmação.<br>3. Tocar em "Criar conta". | A conta é criada no servidor e o aplicativo abre o Início, com a saudação e o perfil Proprietário: quem cria a loja é o dono dela. | — | — |
| CT-02 | R2 · RN02 · RF01 · FP1 | Depois do CT-01, com a sessão encerrada.<br>1. Abrir Criar conta.<br>2. Preencher com o mesmo e-mail do CT-01 e tocar em "Criar conta".<br>3. Trocar o e-mail por outro e a senha por uma de 5 caracteres; tocar em "Criar conta". | No passo 2, recusa e diz que já existe conta com o e-mail. No passo 3, recusa e explica a regra da senha. Nenhuma conta é criada. | — | — |
| CT-03 | R2 · RF06 · FP1 | Sessão aberta.<br>1. Abrir a aba Ajustes.<br>2. Tocar em "Sair" e confirmar. | A sessão é encerrada e o aplicativo volta à tela Entrar. | — | — |
| CT-04 | R2 · RF02 · FP1 | Tela Entrar.<br>1. Informar o e-mail do CT-01 e uma senha errada.<br>2. Tocar em "Entrar". | O acesso é recusado com mensagem genérica, que não diz se o erro está no e-mail ou na senha. | — | — |
| CT-05 | R2 · RF02 · FP1 | Tela Entrar; internet ligada.<br>1. Informar o e-mail e a senha do CT-01.<br>2. Tocar em "Entrar". | O aplicativo abre o Início com a mesma conta e o perfil Proprietário. | — | — |
| CT-06 | R2 · RF05 · FP1 | Tela Entrar.<br>1. Tocar em "Esqueci a senha".<br>2. Informar um e-mail sem "@" e tocar em "Enviar link".<br>3. Corrigir o e-mail e tocar em "Enviar link". | No passo 2, recusa e pede um e-mail válido. No passo 3, informa que o envio do link ainda não existe e que nenhum e-mail foi enviado, como o [`app/README`](../app/README.md) declara. | — | — |
| CT-07 | R1 · FP1 | Sessão do Proprietário.<br>1. Abrir, uma a uma: Entrar, Criar conta, Recuperar senha, Início, Produtos, Novo produto, Detalhes do produto, Movimentar, Relatórios, Ajustes e Fornecedores. | As 11 telas abrem, cada uma com o seu título, e dá para voltar de todas. | — | — |

Evidências: a incluir na execução.

### 3.2 FP2 — Perfis e permissões

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-08 | R2 · R4 · RN01 · RF03 · FP2 | Carga inicial.<br>1. Entrar com `operador@stockeasy.com`.<br>2. Olhar o Início. | A saudação mostra o perfil Operador. O resumo mostra a quantidade de produtos, sem o valor total do estoque. | — | — |
| CT-09 | R4 · RN01 · FP2 | Sessão do Operador.<br>1. Abrir Produtos e tocar em um produto.<br>2. Comparar com a mesma tela na sessão do Proprietário. | Para o Operador, os detalhes não mostram preço de custo nem margem de lucro. Para o Proprietário, mostram. | — | — |
| CT-10 | R4 · RN01 · FP2 | Sessão do Operador.<br>1. Em Produtos, tocar em "Cadastrar produto".<br>2. Preencher os campos e salvar. | O formulário não tem o campo de custo. O produto é salvo e aparece na lista. | — | — |
| CT-11 | R4 · RN01 · FP2 | Sessão do Operador.<br>1. Abrir Relatórios e passar pelas três visões.<br>2. Abrir Ajustes e "Gerenciar fornecedores". | Os relatórios não mostram valores em reais. Os fornecedores aparecem só para consulta, sem criar, editar ou excluir. | — | — |

Evidências: a incluir na execução.

### 3.3 FP3 — Manter produtos

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-12 | R3 · RF07 · RF08 · FP3 | Sessão do Proprietário.<br>1. Em Produtos, tocar em "Cadastrar produto".<br>2. Preencher nome, custo, venda, estoque mínimo 6, quantidade inicial 12, categoria e fornecedor.<br>3. Tocar em "Salvar produto". | O produto aparece na lista com 12 unidades e a situação calculada pelo mínimo. | — | — |
| CT-13 | R3 · R10 · RF07 · FP3 | Formulário Novo produto vazio.<br>1. Tocar em "Salvar produto" sem preencher.<br>2. Preencher só o nome e tocar de novo. | O produto não é salvo, e o formulário diz o que falta, sem perder o que já foi digitado. | — | — |
| CT-14 | R4 · RN03 · FP3 | Formulário Novo produto.<br>1. Informar custo 5,00 e venda 4,00, com os outros campos preenchidos.<br>2. Tocar em "Salvar produto". | O aplicativo avisa que a venda está abaixo do custo, mas deixa salvar. | — | — |
| CT-15 | R3 · RN04 · FP3 | Carga inicial.<br>1. Em Novo produto, informar o código de barras de um produto ativo (`7891234567890`, do Arroz Tipo 1 5kg).<br>2. Preencher o resto e tocar em "Salvar produto". | O cadastro é recusado, com a explicação de que o código já pertence a outro produto. | — | — |
| CT-16 | R7 · RF41 · FP3 | Internet ligada.<br>1. Em Novo produto, digitar `7894900011517` no campo "Código de barras".<br>2. Tocar fora do campo. | O nome do produto é preenchido com o que o serviço externo (Open Food Facts) devolve, e a categoria vem sugerida. | — | — |
| CT-17 | R7 · R10 · RF42 · FP3 | Internet ligada.<br>1. Em Novo produto, digitar um código que o serviço não conhece (`0000000000017`).<br>2. Tocar fora do campo.<br>3. Completar o cadastro à mão e salvar. | O aplicativo informa que não achou o código e o cadastro segue manual, sem travar. | — | — |
| CT-18 | R8 · RF43 · FP3 | Novo produto.<br>1. Tocar no ícone da câmera do campo "Código de barras".<br>2. Permitir o uso da câmera.<br>3. Cancelar a leitura. | O Android pede a permissão da câmera, o leitor abre com a imagem da câmera e, ao cancelar, o formulário volta como estava. | — | — |
| CT-19 | R8 · R7 · RF43 · FP3 | Aparelho com câmera de verdade.<br>1. Em Novo produto, abrir o leitor.<br>2. Apontar para o código de barras de uma embalagem. | O leitor fecha sozinho, o código entra no campo e o nome vem preenchido. | — | — |
| CT-20 | R9 · RF29 · FP3 | Carga inicial.<br>1. Em Produtos, buscar "sabonete".<br>2. Limpar e buscar o código `7891234567894`. | Nos dois casos a lista mostra só o Sabonete 90g. | — | — |
| CT-21 | R9 · RF30 · RF24 · FP3 | Carga inicial.<br>1. Em Produtos, tocar nos filtros Críticos, Baixos e Vencendo, um por vez. | Cada filtro mostra só os produtos daquela situação, e a quantidade ao lado do nome do filtro bate com a lista. | — | — |
| CT-22 | R3 · RF10 · FP3 | Sessão do Proprietário.<br>1. Abrir um produto e tocar em "Editar produto".<br>2. Trocar o nome e o preço de venda e salvar. | Os detalhes mostram o nome e o preço novos. A quantidade em estoque não é editável no formulário: só muda por movimentação. | — | — |
| CT-23 | R3 · RN10 · RF12 · RF13 · FP3 | Sessão do Proprietário; produto com custo 1,20 e venda 2,50.<br>1. Abrir os detalhes do produto. | Aparecem os dados do produto, a margem em reais e em percentual (1,30 e 52,0%) e as movimentações recentes. | — | — |
| CT-24 | R3 · R4 · RN12 · RF11 · FP3 | Produto com pelo menos uma venda no período.<br>1. Nos detalhes, tocar em "Desativar produto" e confirmar.<br>2. Procurar o produto em Produtos e em Movimentar.<br>3. Abrir Relatórios, Mais vendidos. | O produto sai da lista e da escolha de Movimentar, e a venda dele continua contando nos relatórios: o registro não é apagado. | — | — |

Evidências: a incluir na execução.

### 3.4 FP4 — Manter fornecedores

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-25 | R3 · RF14 · RF16 · FP4 | Sessão do Proprietário.<br>1. Em Ajustes, "Gerenciar fornecedores", tocar no botão de cadastrar.<br>2. Preencher nome, telefone e e-mail e salvar.<br>3. Abrir o fornecedor criado, trocar o telefone e salvar. | O fornecedor aparece na lista e, depois da edição, com o telefone novo. | — | — |
| CT-26 | R3 · R4 · RN13 · RF15 · RF16 · FP4 | Carga inicial.<br>1. Abrir um fornecedor que a lista mostra com produtos vinculados.<br>2. Tocar em "Excluir fornecedor". | A exclusão é bloqueada, e a mensagem diz quantos produtos impedem a operação. | — | — |
| CT-27 | R3 · R4 · RN12 · RF16 · FP4 | Carga inicial.<br>1. Abrir um fornecedor com 0 produtos.<br>2. Tocar em "Excluir fornecedor" e confirmar. | O fornecedor sai da lista e deixa de aparecer no cadastro de produto. | — | — |

Evidências: a incluir na execução.

### 3.5 FP5 — Registrar entrada e saída

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-28 | R3 · RF18 · RF20 · RF22 · FP5 | Carga inicial.<br>1. Em Movimentar, escolher Entrada e um produto.<br>2. Quantidade 10, motivo "Compra de fornecedor".<br>3. Ler a previsão e tocar em "Registrar entrada". | Antes de confirmar, a previsão mostra o saldo atual e o saldo depois. Ao registrar, o saldo sobe 10 e a entrada aparece no histórico do produto. | — | — |
| CT-29 | R3 · RF19 · RF20 · RF22 · FP5 | Carga inicial.<br>1. Em Movimentar, escolher Saída e um produto.<br>2. Quantidade 2, motivo "Venda".<br>3. Tocar em "Registrar saída". | O saldo baixa 2 e a saída aparece no histórico do produto. | — | — |
| CT-30 | R4 · RN06 · RF21 · FP5 | Produto com saldo conhecido.<br>1. Em Movimentar, escolher Saída e o produto.<br>2. Informar uma quantidade maior que o saldo. | A saída é bloqueada, com a explicação do motivo, e o saldo não muda. | — | — |
| CT-31 | R4 · RN07 · FP5 | Carga inicial; Refrigerante Cola 2L com 25 unidades e mínimo 20.<br>1. Em Movimentar, Saída, escolher o produto.<br>2. Quantidade 5, motivo "Venda".<br>3. Ler a previsão e registrar. | Antes de confirmar, a previsão avisa que o estoque fica no mínimo. Depois, o produto aparece como Crítico na lista. | — | — |
| CT-32 | R4 · RN05 · FP5 | Depois de uma entrada e de uma saída no mesmo produto.<br>1. Abrir os detalhes do produto.<br>2. Ler as movimentações. | Cada registro mostra o tipo, o motivo, a data e a hora, quem registrou, a quantidade e o saldo resultante. | — | — |

Evidências: a incluir na execução.

### 3.6 FP6 — Responder a alerta

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-33 | R4 · R9 · RN07 · RF25 · FP6 | Um produto em situação crítica (depois do CT-31).<br>1. No Início, tocar no cartão "No mínimo ou abaixo".<br>2. Abrir o produto da lista e tocar em "Entrada".<br>3. Registrar uma entrada que leve o saldo acima do mínimo. | O cartão abre a lista já filtrada em Críticos. Depois da entrada, o produto deixa de ser Crítico e o número do cartão baixa. | — | — |
| CT-34 | R4 · RN11 · RF26 · RF28 · FP6 | Carga inicial, que tem um produto com validade próxima.<br>1. Ver o cartão "Vencendo" no Início.<br>2. Em Ajustes, trocar o prazo do alerta de vencimento para 7 e para 30 dias.<br>3. Voltar ao Início a cada troca. | O título do cartão e a contagem acompanham o prazo escolhido, e o filtro Vencendo da lista mostra os mesmos produtos. | — | — |
| CT-35 | R8 · RF27 · FP6 | Carga inicial.<br>1. Em Ajustes, ligar "Notificações" e permitir quando o Android perguntar.<br>2. Registrar a saída do CT-31.<br>3. Abrir a barra de notificações e tocar na notificação. | Chega a notificação de estoque crítico com o nome do produto, e o toque abre a lista de produtos filtrada em Críticos. | — | — |
| CT-36 | R8 · RF27 · FP6 | Notificações ligadas; produto dentro do prazo de vencimento.<br>1. Esperar o horário do resumo diário (9h). | Chega a notificação com o resumo dos produtos perto do vencimento. | — | — |

Evidências: a incluir na execução.

### 3.7 FP7 — Consultar desempenho

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-37 | R9 · RN08 · RF32 · FP7 | Carga inicial; sessão do Proprietário.<br>1. Abrir o Início. | O painel mostra o total de produtos ativos, o valor total do estoque (soma de quantidade vezes custo de cada produto), os produtos no mínimo ou abaixo e os que estão vencendo. | — | — |
| CT-38 | R9 · RF33 · RF34 · FP7 | Pelo menos uma venda registrada.<br>1. Abrir Relatórios, Mais vendidos, e trocar o período entre 7, 30 e 90 dias.<br>2. Abrir Baixo giro. | Mais vendidos lista os produtos com saída no período, do maior para o menor. Baixo giro lista os produtos parados, com o tempo desde a última saída. | — | — |
| CT-39 | R9 · FP7 | Sessão do Proprietário.<br>1. Em Relatórios, abrir Evolução.<br>2. Tocar em "Compartilhar relatório". | Evolução mostra o valor do estoque ao longo do período. O compartilhamento abre a folha do Android, com o texto do relatório. | — | — |

Evidências: a incluir na execução.

### 3.8 FP8 — Usar sem internet e sincronizar

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-40 | R5 · RF36 · RF37 · FP8 | Sessão da conta criada no CT-01, com tudo enviado.<br>1. Desligar a internet do aparelho.<br>2. Registrar uma venda em Movimentar.<br>3. Voltar ao Início. | A venda é registrada normalmente, e o Início avisa que há 1 registro aguardando envio ao servidor. | — | — |
| CT-41 | R6 · RF39 · FP8 | Depois do CT-40.<br>1. Ligar a internet.<br>2. Abrir Ajustes depois de alguns segundos. | O registro pendente é enviado sem ação do usuário, e o cartão Sincronização mostra que tudo foi enviado, com o horário. | — | — |
| CT-42 | R6 · RF40 · FP8 | Sessão da conta criada no CT-01; internet ligada.<br>1. Em Ajustes, tocar em "Sincronizar agora". | O botão mostra que está sincronizando e, ao terminar, aparece o aviso com o resultado. | — | — |
| CT-43 | R5 · R2 · FP8 | Conta que já entrou neste aparelho; sessão encerrada.<br>1. Desligar a internet.<br>2. Entrar com o e-mail e a senha. | O acesso funciona sem internet, e os dados do aparelho aparecem. | — | — |

Evidências: a incluir na execução.

### 3.9 Estados e acessibilidade

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-44 | R10 | Carga inicial.<br>1. Em Produtos, buscar um nome que não existe.<br>2. Limpar a busca e tocar num filtro sem produtos.<br>3. Abrir Relatórios e observar a abertura. | A lista vazia explica por que está vazia, com textos diferentes para busca e para filtro. Enquanto os dados carregam, aparece o indicador com uma frase. | — | — |
| CT-45 | R10 | Sessão da conta criada no CT-01.<br>1. Desligar a internet.<br>2. Em Ajustes, tocar em "Sincronizar agora". | O aplicativo não trava nem fecha: explica que não há conexão e que os registros continuam salvos no aparelho. | — | — |
| CT-46 | R11 | Fonte do aparelho no tamanho máximo.<br>1. Abrir Início, Produtos, Novo produto, Movimentar e Detalhes do produto. | Os textos aparecem inteiros, sem corte e sem um elemento por cima do outro, e os botões continuam alcançáveis. | — | — |
| CT-47 | R11 | Fonte normal.<br>1. Em cada uma das 11 telas, listar os elementos tocáveis com o nome que o leitor de tela recebe e o tamanho da área de toque. | Todo elemento tocável tem nome e pelo menos 48 dp de altura e de largura. | — | — |

Evidências: a incluir na execução.

### 3.10 Verificações por inspeção

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-48 | R12 | Código do ramo testado.<br>1. Listar, nas telas (`app/src/screens`), as importações de repositórios e de banco.<br>2. Listar, nos serviços, as importações de telas. | As telas falam só com os serviços, e os serviços não conhecem as telas: três camadas com dependência em sentido único, como o [`03-arquitetura.md`](03-arquitetura.md) descreve. | — | — |
| CT-49 | R13 | Repositório no GitHub.<br>1. Contar os commits por autor no ramo principal.<br>2. Ver a distribuição dos commits pelas semanas e a integração por pull request. | Histórico com commits ao longo dos ciclos, mensagens descritivas e integração por pull request revisado, distribuído entre os integrantes. | — | — |
| CT-50 | R14 | Ramo testado.<br>1. Gerar o APK de release assinado.<br>2. Instalar num aparelho sem o ambiente de desenvolvimento e abrir. | O APK é gerado e assinado, instala e abre na tela Entrar. | — | — |

---

## 4. Defeitos

A preencher depois da execução do roteiro.

Escala de severidade:

| Severidade | Quando |
| --- | --- |
| Bloqueante | Impede concluir um fluxo principal, perde ou corrompe dado, ou fecha o aplicativo |
| Alta | O fluxo termina, mas com resultado errado, regra de negócio violada ou sem saída clara para o usuário |
| Média | Atrapalha (mensagem confusa, passo a mais, estado sem indicação), com contorno simples |
| Baixa | Texto ou aparência, sem efeito no uso |

---

## 5. Sessões de usabilidade

A preencher quando as fichas voltarem.

---

## 6. Leitor de tela

A preencher quando as fichas voltarem.

---

## 7. Testes automatizados

Além do roteiro manual, o aplicativo tem testes automatizados que rodam sem emulador. Em 24/11/2026, `npm test` executou 156 testes, todos passando.

| Grupo | Arquivos | Testes |
| --- | --- | --- |
| Regras de negócio | `regras.test.mjs` | 86 |
| Banco local (serviços, repositórios e migrações) | `cadastro`, `estoque`, `migracao`, `produto` e `relatorio` | 31 |
| Sincronização e serviço externo | `autenticacao-remota`, `sincronizacao` e `produto-externo` | 33 |
| Notificações | `notificacoes.test.mjs` | 6 |

Eles cobrem as regras e os serviços; as telas são cobertas pelo roteiro da seção 3. Como rodar está no [`app/README`](../app/README.md).

---

## 8. Limites desta verificação

A preencher depois da execução, com os casos que o emulador não cobre.

---

## 9. Controle de versões

| Versão | Data | Alterações | Responsável |
| --- | --- | --- | --- |
| 1.0 | 24/11/2026 | Roteiro de testes funcionais com a cobertura de R1 a R14, antes da execução | Equipe StockEasy |
