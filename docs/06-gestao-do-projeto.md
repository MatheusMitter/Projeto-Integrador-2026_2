# Gestão do Projeto — StockEasy

**Projeto Integrador · ADS 2026/2 · PUC Goiás**
**Equipe:** StockEasy · **Entrega:** N1 — 29/09 a 02/10/2026
**Versão:** 1.7 — 02/12/2026

Atende ao item 5 da composição da N1: backlog priorizado, distribuição de responsabilidades e regularidade do histórico de versionamento.

---

## 1. Identificação

| Campo                   | Preenchimento                                                                     |
| ----------------------- | --------------------------------------------------------------------------------- |
| Nome da equipe          | StockEasy                                                                         |
| Domínio do problema     | Gestão e produtividade — controle de estoque e inventário para pequenos comércios |
| Pilha adotada           | React Native com Expo · SQLite · Spring Boot · PostgreSQL · Open Food Facts       |
| Endereço do repositório | https://github.com/MatheusMitter/Projeto-Integrador-2026_2                        |
| Ciclo de referência     | Ciclo 4 — semanas 16 e 17, de 16 a 27/11/2026                                     |

---

## 2. Integrantes e atribuições

| Integrante              | Matrícula          | Frente técnica                                                                               |
| ----------------------- | ------------------ | -------------------------------------------------------------------------------------------- |
| Matheus Oliveira Mitter | 2025.1.0120.0128-3 | Retaguarda e dados: modelagem, migrações, DAO com JDBC, API REST, autenticação e autorização |
| Vitor Leal dos Santos   | 2025.1.0120.0071-6 | Aplicação móvel: telas, navegação, componentes, formulários e validações                     |
| Felipe Milhomem Rocha   | 2025.1.0120.0024-4 | Integração: persistência local, sincronização, serviço externo, recursos nativos e testes    |

As frentes são interdependentes por desenho. A modelagem e a API sustentam as telas; a camada de persistência local sustenta a operação offline de todas elas. Nenhuma frente entrega valor isolada.

---

## 3. Ciclos de desenvolvimento

O planejamento segue os quatro ciclos da Seção 6 e o detalhamento semanal da Seção 7.2 do documento norteador.

| Ciclo   | Semanas | Período            | Objetivo                                                                                                   | Marco        |
| ------- | ------- | ------------------ | ---------------------------------------------------------------------------------------------------------- | ------------ |
| Ciclo 1 | 7 e 8   | 14 a 25/09/2026    | Estrutura em camadas, navegação, autenticação e primeiro módulo funcional integrado à persistência local   | Entrega N1   |
| Ciclo 2 | 11 e 12 | 13 a 23/10/2026    | Manutenção completa das entidades, validações, regras de negócio, listagens com filtro e visão consolidada | —            |
| Ciclo 3 | 13 e 14 | 26/10 a 06/11/2026 | Retaguarda, sincronização, serviço externo e recursos nativos                                              | Checkpoint 2 |
| —       | 15      | 09 a 13/11/2026    | Testes funcionais e sessões de usabilidade                                                                 | —            |
| Ciclo 4 | 16 e 17 | 16 a 27/11/2026    | Correção de defeitos, acessibilidade, pacote instalável                                                    | Congelamento |

---

## 4. Planejamento do Ciclo 1

Escopo definido pelo item 4 da N1: navegação estruturada, autenticação e ao menos um módulo funcional integrado à persistência.

| História | Descrição                       | Responsável | Estimativa |
| -------- | ------------------------------- | ----------- | ---------- |
| US01     | Cadastro de usuário             | Vitor       | M          |
| US02     | Login no sistema                | Vitor       | P          |
| US05     | Cadastrar produto               | Vitor       | G          |
| US06     | Listar produtos com busca       | Vitor       | M          |
| US07     | Visualizar detalhes do produto  | Vitor       | M          |
| US10     | Registrar entrada de mercadoria | Felipe      | G          |
| US11     | Registrar saída de mercadoria   | Felipe      | G          |
| US24     | Persistência local              | Felipe      | G          |

A estrutura de navegação que conecta essas telas e a organização do projeto em camadas são trabalho transversal, não atribuído a uma história isolada.

A modelagem de dados que sustenta o ciclo foi concluída e validada em PostgreSQL, com registro em [`02-modelagem-de-dados.md`](02-modelagem-de-dados.md).

### Por que a persistência local está no Ciclo 1

O planejamento anterior colocava a persistência local no terceiro ciclo. A Semana 8 do cronograma oficial exige "conclusão do primeiro módulo funcional integrado à persistência local", e o item 4 da N1 repete a exigência. Sem persistência local no Ciclo 1, o item 4 não fecha. A história foi remanejada.

---

## 5. Política de versionamento

Conforme a Seção 6.2 do documento norteador.

| Prática                 | Definição                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| Ramo principal          | `main`, protegido, sem envio direto                                                                            |
| Ramos de funcionalidade | `feat/<escopo>`, `fix/<escopo>`, `docs/<escopo>`                                                               |
| Integração              | Por requisição de incorporação, revisada por outro integrante                                                  |
| Mensagem de commit      | Descreve a alteração realizada; mensagens genéricas como "ajustes" não são aceitas                             |
| Frequência              | Commits ao longo do desenvolvimento, não concentrados perto das entregas                                       |
| Autoria                 | Cada integrante versiona o próprio trabalho, com commits em seu nome                                           |
| Credenciais             | Não versionadas; variáveis de ambiente lidas de `.env`. O arquivo de modelo entra no Ciclo 3, com a retaguarda |

### Convenção de mensagem

```
<tipo>(<escopo>): <o que mudou>

feat(produto): adiciona validacao de estoque minimo no cadastro
fix(movimentacao): corrige calculo de saldo em saida parcial
docs(arquitetura): registra decisao sobre persistencia local
```

Tipos em uso: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.

---

## 6. Quadro de tarefas

O backlog é mantido em GitHub Projects, em <https://github.com/users/MatheusMitter/projects/1>, aberto ao docente, no formato de quadro com as colunas Backlog, A fazer, Em andamento, Em revisão e Concluído. O quadro foi montado em 10/11/2026 a partir do [`05-backlog.md`](05-backlog.md); até essa data, o backlog existia só nesse documento.

Cada história do backlog é um cartão, com responsável, ciclo, prioridade, estimativa e os critérios de aceite transcritos. A coluna segue os critérios conferidos no aplicativo: a história só vai para Concluído quando todos estão atendidos. Por isso uma história pode constar como entregue no registro de um ciclo (seção 7) e seguir Em andamento, por um critério que ficou para o Ciclo 4. A coluna Backlog guarda as histórias que ficaram fora desta versão.

| Indicador                        | Valor                                      |
| -------------------------------- | ------------------------------------------ |
| Histórias                        | 30, em 10 épicos                           |
| Prioridade ALTA                  | 17                                         |
| Prioridade MÉDIA                 | 10                                         |
| Prioridade BAIXA                 | 3                                          |
| Histórias no Ciclo 1             | 8                                          |
| Situação em 01/12/2026           | 25 concluídas, 1 a fazer, 4 fora desta versão                  |
| Requisitos obrigatórios cobertos | 14 de 14, com ciclo de fechamento definido |

---

## 7. Registro do Ciclo 1

Registro conforme a Seção 6.1: o que foi concluído, o que foi replanejado e quais impedimentos foram identificados.

### Concluído no ciclo

| Entrega                | Situação                                                                                           |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| Documento de projeto   | Concluído — contexto, personas, 43 requisitos funcionais, 15 não funcionais e 13 regras de negócio |
| Modelagem de dados     | Concluída e validada em PostgreSQL 16, com as regras verificadas na prática                        |
| Definição arquitetural | Concluída — camadas, fluxo de dados, pilha justificada e 7 decisões registradas                    |
| Protótipo navegável    | Concluído — 11 telas, conformidade estrutural de acessibilidade verificada                         |
| Backlog priorizado     | Concluído — 30 histórias com ciclo, responsável e critérios de aceite                              |
| Aplicação parcial      | Em implementação                                                                                   |

### Replanejado no ciclo

| Item                                          | De                       | Para               | Motivo                                                                                                   |
| --------------------------------------------- | ------------------------ | ------------------ | -------------------------------------------------------------------------------------------------------- |
| Persistência local (US24)                     | Terceiro ciclo           | Ciclo 1            | Exigida pela Semana 8 e pelo item 4 da N1                                                                |
| Listar e editar fornecedores (US16)           | Prioridade BAIXA         | Prioridade ALTA    | O requisito R3 exige manutenção completa sobre duas entidades; sem ela, Fornecedor teria apenas cadastro |
| Leitura de código de barras nas movimentações | Pré-requisito do Ciclo 1 | Ciclo 3            | Dependia de recurso nativo previsto para o Ciclo 3; no Ciclo 1 o produto é selecionado por busca textual |
| Manutenção de categorias (US30)               | Inexistente              | Ciclo 2            | A categoria passou a ser entidade no modelo e não havia história cobrindo sua manutenção                 |
| Política de exclusão de registros             | Indefinida               | Desativação (RN12) | O backlog descrevia três comportamentos incompatíveis para a mesma operação                              |

### Impedimentos identificados

| Impedimento                                                                 | Encaminhamento                                                                                                      |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Inconsistências entre backlog, modelagem e protótipo, detectadas na revisão | Corrigidas e registradas em [`99-historico-de-revisao.md`](99-historico-de-revisao.md)                              |
| Paleta do protótipo reprovava no contraste exigido pelo R11                 | Paleta substituída e verificada; registro em [`04-prototipo.md`](04-prototipo.md)                                   |
| Erros no script de banco que impediriam a execução em outros ambientes      | Corrigidos e validados por execução real em PostgreSQL                                                              |
| Implementação da aplicação parcial concentrada no fim do ciclo              | Escopo reduzido ao mínimo verificável do item 4, com retaguarda adiada para o Ciclo 3 conforme o cronograma oficial |

---

## 7.1 Registro do Ciclo 2 (13 a 23/10)

Registro feito em 02/11/2026 a partir do histórico do repositório e de [`99-historico-de-revisao.md`](99-historico-de-revisao.md).

### Concluído no ciclo

| Entrega                                              | Situação                                                                                                                       |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Acesso (US03, US04)                                  | Concluído — criação de conta, login com os dois perfis e recuperação de senha com resposta neutra                                |
| Produtos (US08, US09)                                | Concluído — edição e desativação de produto, com confirmação que explica o efeito                                               |
| Fornecedores (US15, US16)                            | Concluído — cadastro, edição e desativação; fornecedor com produto vinculado não é removido                                      |
| Alertas e consultas (US13, US17, US18, US19)         | Concluído — situação por produto, busca e filtro por situação, painel com indicadores e ranking, relatórios por período          |
| Histórico (US12)                                     | Concluído — últimas movimentações por produto, com saldo e responsável                                                           |
| Categorias (US30)                                    | Parcial — categoria é entidade no modelo e no aplicativo, com lista fixa; criar e renomear categoria ficou para o Ciclo 3        |
| Revisão antes do Checkpoint 2 (12 e 14/10)           | Concluída — camadas reorganizadas (tela → serviço → repositório), RN01 e RN12 aplicadas no serviço, banco alinhado, 100 testes   |
| Atualização do Expo SDK 51 para o 57 (14/10)         | Concluída — projeto compilando no SDK 57, APK de release assinado, documentação de execução refeita                             |

Requisitos fechados no ciclo, conforme o planejamento: R2, R3, R4 e R9.

### Replanejado no ciclo

| Item                                   | De      | Para    | Motivo                                                                                                   |
| -------------------------------------- | ------- | ------- | -------------------------------------------------------------------------------------------------------- |
| Criar e renomear categoria (US30)      | Ciclo 2 | Ciclo 3 | A lista fixa atende o cadastro de produto; a manutenção depende da tela de configurações                 |
| Identidade visual própria (logo e paleta) | —    | Ciclo 3 | O protótipo e o aplicativo usavam a identidade provisória do Figma; a definitiva foi definida em 19/10 ([`07-identidade-visual.md`](07-identidade-visual.md)) e ainda não está aplicada nas telas |

### Impedimentos identificados

| Impedimento                                                                                   | Encaminhamento                                                                                        |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Telas acessavam os repositórios direto, contra a arquitetura definida                          | Camada de serviço criada para produto, cadastro, relatório e sincronização; registro no `99`, seção 10 |
| O Expo Go das lojas deixou de abrir o projeto no SDK 51                                        | Atualização para o SDK 57 e build de desenvolvimento própria, sem depender do Expo Go                  |
| Alertas do `npm audit` em ferramentas do Expo, sem correção compatível com o SDK                | Conferido que nenhum pacote afetado entra no APK; registro no `99`, seções 12 e 13                     |

## 7.2 Registro do Ciclo 3 (26/10 a 06/11)

Registro feito em 05/11/2026, véspera do Checkpoint 2, a partir do histórico do repositório e de [`99-historico-de-revisao.md`](99-historico-de-revisao.md), seção 14.

### Concluído no ciclo

| Entrega                                         | Situação                                                                                                                                  |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Serviço externo (US23)                          | Concluído — o código de barras preenche nome e categoria pelo Open Food Facts; sem resposta em 5 segundos, o cadastro segue manual          |
| Câmera (US21)                                   | Concluído — leitura do código de barras no cadastro de produto e na movimentação                                                           |
| Retaguarda (base para US25)                     | Concluído — Spring Boot 3.5 com quatro endpoints (registrar, entrar, enviar e baixar), Flyway e token JWT; publicada no Render, banco no Neon |
| Sincronização (US25)                            | Concluído — login e criação de conta pela retaguarda, fila de pendentes, envio e download automáticos e botão "Sincronizar agora"            |
| Senha e token no aparelho (DA11)                | Concluído — senha só como resumo com sal; token no armazenamento seguro do Android                                                          |
| Notificações (US22)                             | Concluído — aviso de estoque crítico na hora da saída e resumo diário de vencimento, com interruptor em Ajustes                              |
| Alerta de vencimento completo (US14)            | Concluído — prazo de 7, 15 ou 30 dias escolhido em Ajustes, usado no Painel, na lista e no resumo diário                                    |
| Identidade visual nas telas de acesso           | Concluído — ícone, abertura e login com a identidade de 19/10 ([`07-identidade-visual.md`](07-identidade-visual.md))                        |

Requisitos fechados no ciclo, conforme o planejamento: R6, R7 e R8.

### Replanejado no ciclo

| Item                                              | De      | Para      | Motivo                                                                                                                     |
| ------------------------------------------------- | ------- | --------- | -------------------------------------------------------------------------------------------------------------------------- |
| Criar e renomear categoria (US30)                 | Ciclo 3 | A definir | O ciclo priorizou R6, R7 e R8, cobrados no Checkpoint 2                                                                    |
| Identidade visual nas demais telas                | Ciclo 3 | A definir | Aplicada depois das telas novas de sincronização e notificação, para não desenhar duas vezes                              |
| Comprovação em aparelho físico (R14)              | Ciclo 3 | Ciclo 4   | A demonstração do Checkpoint 2 é no emulador; o aparelho físico fica até o congelamento, em 27/11                           |
| Contas de operador na retaguarda                  | —       | A definir | Uma conta criada num aparelho já ligado a uma loja fica só nele; criar operadores no servidor depende da administração de usuários |

### Impedimentos identificados

| Impedimento                                                                                       | Encaminhamento                                                                                     |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| O gerador oficial de projetos Spring passou a oferecer só a versão 4, e a decisão era a 3.5          | Projeto Maven montado à mão, com o Maven Wrapper                                                    |
| A hospedagem escolhida não tem Java nativo                                                         | Imagem em `api/Dockerfile`                                                                          |
| A hospedagem gratuita dorme sem uso e leva cerca de 1 minuto para acordar                          | Acordar antes da demonstração; login com limite de 8 segundos; reserva com a retaguarda local       |
| Os identificadores criados no aparelho não estavam no formato UUID do banco do servidor            | Migração 2 do banco do aparelho, com identificadores no formato padrão                              |
| A senha ficava em texto no banco do aparelho                                                       | Resumo com sal, aplicado pela mesma migração                                                        |
| Até 05/11, o código entrou no `main` por envio direto ou por pull request sem revisão de outro integrante | A partir de 06/11, a regra é que a integração no `main` passe por pull request revisado por outro integrante. O dos Ciclos 2 e 3 foi dividido em dois: o #3 foi revisado e aprovado por um colega; o #4 recebeu o merge sem revisão e fica registrado como exceção. Os dois seguintes, #5 e #6, também receberam o merge sem revisão (seção 7.3) |

---

## 7.3 Registro da Semana 15 e do Ciclo 4 (09 a 27/11)

Registro feito em 01/12/2026, a partir do histórico do repositório, do [`08-testes.md`](08-testes.md) e de [`99-historico-de-revisao.md`](99-historico-de-revisao.md), seção 15. Inclui o que foi fechado entre o congelamento e esta data.

### Concluído no período

| Entrega | Situação |
| --- | --- |
| Identidade visual nas 11 telas | Concluído em 10/11 — cores, letras e medidas do [`07-identidade-visual.md`](07-identidade-visual.md) aplicadas, com contraste, área de toque e fonte no máximo conferidos |
| Backlog conferido e quadro no GitHub Projects | Concluído em 10 e 11/11 — cada critério de aceite conferido no aplicativo; 30 cartões no quadro |
| Roteiro de testes funcionais (US28) | Concluído — 55 casos, executados em emulador em 24/11, 27/11 e 01/12; resultados e capturas no `08-testes.md` |
| Mudanças do Ciclo 4 | Concluído em 27/11 — confirmação depois de salvar, toque nos mais vendidos, mostrar e ocultar a senha, indicador de sincronização e aviso de sem internet |
| Correção de defeitos | Concluído — 17 defeitos registrados com severidade; 13 corrigidos e 4 justificados |
| Pacote instalável (R14) | Concluído em parte — APK de release assinado, testado em emulador; falta o celular físico |
| Lista de conformidade e relatório técnico | Concluído — [`09-conformidade.md`](09-conformidade.md) e [`10-relatorio-tecnico.md`](10-relatorio-tecnico.md) |
| Material das sessões de usabilidade e da verificação com leitor de tela | Concluído em 24/11 — convite, termo, tarefas, ficha e questionário |

Requisitos fechados no período, conforme o planejamento: R10. R11 e R14 ficaram parciais, como a lista de conformidade registra.

### Replanejado no período

| Item | De | Para | Motivo |
| --- | --- | --- | --- |
| Execução do roteiro de testes (US28) | Semana 15 | 24/11 a 01/12 | O roteiro foi escrito e executado depois do redesenho das telas e da conferência do backlog |
| Sessões de usabilidade com usuários (US29) | Semana 15 | A realizar | A semana passou sem sessão marcada; o material ficou pronto em 24/11, e as sessões não aconteceram até 01/12 |
| Teste com o leitor de tela ligado (R11) | Ciclo 4 | A realizar | Depende de uma pessoa com o aparelho; o roteiro da verificação está pronto |
| Comprovação em aparelho físico (R14) | Ciclo 4 | A realizar | Não foi feita até 01/12; o pacote foi testado em emulador |
| Recuperar os dados da loja num celular novo | Ciclo 4 | Fora desta versão | A correção apaga dados do aparelho e pedia um ciclo próprio de testes |

### Impedimentos identificados

| Impedimento | Encaminhamento |
| --- | --- |
| O Android avisa o aplicativo a cada mudança de sinal, e cada aviso pedia uma sincronização | Corrigido em 27/11: só a volta da internet pede a sincronização (defeito D-13 do `08-testes.md`) |
| O emulador não lê código de barras de verdade nem espera o horário do resumo diário | Os dois casos ficaram como não executados, com o motivo, na seção 8 do `08-testes.md` |
| O histórico do ramo principal está concentrado em um integrante (R13) | Registrado como parcial na lista de conformidade. O que foi feito desde 10/11 foi para o ramo principal em 02/12, pelos pull requests #5 e #6, que receberam o merge sem revisão de outro integrante e ficam registrados como exceção, como o #4 (seção 7.2) |

---

## 8. Planejamento dos ciclos seguintes

### Ciclo 2 — 13 a 23/10

| Frente       | Histórias        | Responsável     |
| ------------ | ---------------- | --------------- |
| Produtos     | US08, US09       | Vitor           |
| Fornecedores | US15, US16       | Vitor           |
| Categorias   | US30             | Vitor           |
| Acesso       | US03, US04       | Vitor e Matheus |
| Alertas      | US13             | Matheus         |
| Consultas    | US17, US18, US19 | Matheus         |
| Histórico    | US12             | Felipe          |

Fecha os requisitos R2, R3, R4 e R9.

### Ciclo 3 — 26/10 a 06/11

| Frente               | Histórias      | Responsável |
| -------------------- | -------------- | ----------- |
| Retaguarda e API     | Base para US25 | Matheus     |
| Alerta de vencimento | US14           | Matheus     |
| Sincronização        | US25           | Felipe      |
| Serviço externo      | US23           | Felipe      |
| Recursos nativos     | US21, US22     | Felipe      |

Fecha os requisitos R6, R7 e R8. É o escopo do Checkpoint 2, em 06/11.

### Semana 15 — 09 a 13/11

Execução do roteiro de testes funcionais (US28) e das sessões de usabilidade com usuários do perfil-alvo (US29), sob responsabilidade de Felipe, com registro e classificação de defeitos.

### Ciclo 4 — 16 a 27/11

Correção dos defeitos priorizados, refinamento de acessibilidade e tratamento de erros, geração do pacote instalável e teste de instalação em dispositivo físico. Fecha R10, R11 e R14. Congelamento de escopo em 27/11.

---

## 9. Reuniões e comunicação

| Item                 | Definição                                                               |
| -------------------- | ----------------------------------------------------------------------- |
| Reunião de ciclo     | Semanal, para revisar o andamento e redistribuir o que estiver parado   |
| Canal de comunicação | Grupo de mensagens da equipe, para o dia a dia                          |
| Registro de decisão  | Decisões técnicas relevantes são registradas no memorial de arquitetura |
| Registro de ciclo    | Esta seção é atualizada ao término de cada ciclo                        |

---

## 10. Rastreabilidade da gestão

| Exigência da Seção 6.1                                             | Onde é atendida                                    |
| ------------------------------------------------------------------ | -------------------------------------------------- |
| Backlog em ferramenta de gestão, em formato de história de usuário | GitHub Projects e [`05-backlog.md`](05-backlog.md) |
| Itens priorizados e atribuídos a responsáveis                      | 30 histórias, todas com prioridade e responsável   |
| Registro do concluído, replanejado e impedimentos por ciclo        | Seção 7 deste documento                            |
| Quadro e repositório acessíveis ao docente                         | Repositório público                                |
| Estimativas de esforço                                             | Legenda e estimativa por história no backlog       |

---

## Controle de versões

| Versão | Data       | Alterações                                | Responsável      |
| ------ | ---------- | ----------------------------------------- | ---------------- |
| 1.0    | 28/09/2026 | Versão inicial, com o registro do Ciclo 1 | Equipe StockEasy |
| 1.1    | 02/11/2026 | Registro do Ciclo 2 (seção 7.1), a partir do histórico do repositório e do `99` | Equipe StockEasy |
| 1.2    | 05/11/2026 | Registro do Ciclo 3 (seção 7.2), na véspera do Checkpoint 2 | Equipe StockEasy |
| 1.3    | 05/11/2026 | Ciclo de referência da identificação (seção 1) e impedimento da integração sem revisão (seção 7.2) | Equipe StockEasy |
| 1.4    | 10/11/2026 | Seção 7.2: registra que o pull request #4 entrou sem revisão de colega | Equipe StockEasy |
| 1.5    | 10/11/2026 | Seção 6: link do quadro no GitHub Projects, data em que foi montado, regra da coluna e situação das histórias | Equipe StockEasy |
| 1.6    | 01/12/2026 | Registro da Semana 15 e do Ciclo 4 (seção 7.3); ciclo de referência da identificação (seção 1); situação das histórias no quadro (seção 6) | Equipe StockEasy |
| 1.7    | 02/12/2026 | Seções 7.2 e 7.3: registra que os pull requests #5 e #6 entraram sem revisão de colega | Equipe StockEasy |
