# Verificação e Testes — StockEasy

**Projeto Integrador · ADS 2026/2 · PUC Goiás**
**Equipe:** StockEasy · **Entrega:** N2 — 07 a 11/12/2026
**Versão:** 1.2 — 01/12/2026

Atende ao item 3 da composição da N2 (Seção 8.2 do documento norteador) e à Seção 6.3: roteiro de testes funcionais com resultado esperado e resultado obtido, sessões de usabilidade e defeitos registrados com severidade e acompanhados até a correção ou a justificativa.

---

## 1. Ambiente

| Item | Valor |
| --- | --- |
| Versão testada | Ramo `feat/testes-e-relatorio-final`. CT-01 a CT-23: código do aplicativo no commit `8d86f6c`. CT-24 a CT-39: commit `b9a6172`, que já tem as cinco mudanças do Ciclo 4. CT-40 a CT-50: commit `b0d7c3b`, com as correções do D-13 e do D-14 (seção 4). Retestes e CT-51 a CT-55: commit `cf87949`, com as demais correções; reteste do D-15: commit `89143e1` |
| Data da execução | 24/11/2026 (CT-01 a CT-23), 27/11/2026 (CT-24 a CT-50) e 01/12/2026 (retestes e CT-51 a CT-55) |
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
| R2 — Autenticação e perfis | CT-01 a CT-06, CT-08, CT-53 |
| R3 — Cadastros completos | CT-12, CT-13, CT-22, CT-24, CT-25 a CT-29, CT-51 |
| R4 — Regras de negócio não triviais | CT-08 a CT-11 (RN01), CT-30 (RN06), CT-31 e CT-33 (RN07), CT-24 e CT-27 (RN12), CT-26 (RN13) |
| R5 — Persistência local | CT-40, CT-43, CT-55 |
| R6 — Persistência remota e sincronização | CT-01, CT-41, CT-42, CT-54 |
| R7 — Serviço externo | CT-16, CT-17 |
| R8 — Recurso nativo | CT-18, CT-19, CT-35, CT-36 |
| R9 — Consulta e visão consolidada | CT-20, CT-21, CT-37, CT-38, CT-39, CT-52 |
| R10 — Tratamento de erros e estados | CT-13, CT-17, CT-44, CT-45, CT-51, CT-54, CT-55 |
| R11 — Usabilidade e acessibilidade | CT-46, CT-47 |
| R12 — Arquitetura em camadas | CT-48 |
| R13 — Versionamento | CT-49 |
| R14 — Pacote instalável | CT-50 |

---

## 3. Roteiro

Cada caso traz o que ele cobre, a pré-condição e os passos, o resultado esperado e o resultado obtido. A situação é `Passou`, `Passou em parte`, quando um trecho do resultado esperado não pôde ser observado, `Falhou (D-nn)`, com o número do defeito da seção 4, ou `Não executado`, com o motivo. Quando o defeito foi corrigido, o resultado obtido ganha a linha do reteste e a situação passa a `Corrigido e retestado (D-nn)`.

**Resumo da execução, em 01/12/2026**

| Situação | Casos |
| --- | --- |
| Passou | 47 |
| Passou em parte | 2 (CT-38 e CT-44) |
| Falhou, corrigido e retestado | 2 (CT-46 e CT-48) |
| Falhou, com justificativa | 1 (CT-47) |
| Falhou, sem correção por código | 1 (CT-49) |
| Não executado | 2 (CT-19 e CT-36) |
| Total | 55 |

### 3.1 FP1 — Primeiro uso e acesso

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-01 | R2 · R6 · RF01 · FP1 | Carga inicial; internet ligada; servidor acordado.<br>1. Na tela Entrar, tocar em "Não tem conta? Criar conta".<br>2. Preencher nome, um e-mail de teste nunca usado, senha e confirmação.<br>3. Tocar em "Criar conta". | A conta é criada no servidor e o aplicativo abre o Início, com a saudação e o perfil Proprietário: quem cria a loja é o dono dela. | 24/11: conta de teste criada no servidor; abriu o Início com "Olá, Teste · Proprietário". | Passou |
| CT-02 | R2 · RN02 · RF01 · FP1 | Depois do CT-01, com a sessão encerrada.<br>1. Abrir Criar conta.<br>2. Preencher com o mesmo e-mail do CT-01 e tocar em "Criar conta".<br>3. Trocar o e-mail por outro e a senha por uma de 5 caracteres; tocar em "Criar conta". | No passo 2, recusa e diz que já existe conta com o e-mail. No passo 3, recusa e explica a regra da senha. Nenhuma conta é criada. | 24/11: no passo 2, "Já existe uma conta com este e-mail."; no passo 3, "A senha precisa ter no mínimo 8 caracteres." Nenhuma conta criada. | Passou |
| CT-03 | R2 · RF06 · FP1 | Sessão aberta.<br>1. Abrir a aba Ajustes.<br>2. Tocar em "Sair" e confirmar. | A sessão é encerrada e o aplicativo volta à tela Entrar. | 24/11: o aplicativo pediu a confirmação ("Sair da conta. Os registros ainda não sincronizados continuam salvos neste aparelho.") e voltou à tela Entrar. | Passou |
| CT-04 | R2 · RF02 · FP1 | Tela Entrar.<br>1. Informar o e-mail do CT-01 e uma senha errada.<br>2. Tocar em "Entrar". | O acesso é recusado com mensagem genérica, que não diz se o erro está no e-mail ou na senha. | 24/11: "E-mail ou senha inválidos." | Passou |
| CT-05 | R2 · RF02 · FP1 | Tela Entrar; internet ligada.<br>1. Informar o e-mail e a senha do CT-01.<br>2. Tocar em "Entrar". | O aplicativo abre o Início com a mesma conta e o perfil Proprietário. | 24/11: abriu o Início com "Olá, Teste · Proprietário". | Passou |
| CT-06 | R2 · RF05 · FP1 | Tela Entrar.<br>1. Tocar em "Esqueci a senha".<br>2. Informar um e-mail sem "@" e tocar em "Enviar link".<br>3. Corrigir o e-mail e tocar em "Enviar link". | No passo 2, recusa e pede um e-mail válido. No passo 3, informa que o envio do link ainda não existe e que nenhum e-mail foi enviado, como o [`app/README`](../app/README.md) declara. | 24/11: no passo 2, "Informe um e-mail válido."; no passo 3, "O envio do link por e-mail ainda não existe nesta versão do aplicativo. Nenhum e-mail foi enviado." | Passou |
| CT-07 | R1 · FP1 | Sessão do Proprietário.<br>1. Abrir, uma a uma: Entrar, Criar conta, Recuperar senha, Início, Produtos, Novo produto, Detalhes do produto, Movimentar, Relatórios, Ajustes e Fornecedores. | As 11 telas abrem, cada uma com o seu título, e dá para voltar de todas. | 24/11: as 11 telas abriram com os títulos Entrar, Criar conta, Recuperar senha, Início, Produtos, Novo produto, Detalhes do produto, Movimentar, Relatórios, Ajustes e Fornecedores; o voltar funcionou em todas. | Passou |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-01 a CT-07: primeiro uso e acesso](testes/fp1.jpg)

### 3.2 FP2 — Perfis e permissões

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-08 | R2 · R4 · RN01 · RF03 · FP2 | Carga inicial.<br>1. Entrar com `operador@stockeasy.com`.<br>2. Olhar o Início. | A saudação mostra o perfil Operador. O resumo mostra a quantidade de produtos, sem o valor total do estoque. | 24/11: "Olá, Júnior · Operador"; o resumo mostrou "Produtos ativos: 5, no estoque desta loja", sem valor em reais. | Passou |
| CT-09 | R4 · RN01 · FP2 | Sessão do Operador.<br>1. Abrir Produtos e tocar em um produto.<br>2. Comparar com a mesma tela na sessão do Proprietário. | Para o Operador, os detalhes não mostram preço de custo nem margem de lucro. Para o Proprietário, mostram. | 24/11: para o Operador, os detalhes do Sabonete 90g não trouxeram a parte Precificação; para o Proprietário, trouxeram custo R$ 1,20, venda R$ 2,50 e margem R$ 1,30 (52,0%). | Passou |
| CT-10 | R4 · RN01 · FP2 | Sessão do Operador.<br>1. Em Produtos, tocar em "Cadastrar produto".<br>2. Preencher os campos e salvar. | O formulário não tem o campo de custo. O produto é salvo e aparece na lista. | 24/11: formulário sem o campo de custo, com a frase "O preço de custo é informado pelo proprietário."; "Produto do operador" salvo, e a lista passou a 6 itens. | Passou |
| CT-11 | R4 · RN01 · FP2 | Sessão do Operador.<br>1. Abrir Relatórios e passar pelas três visões.<br>2. Abrir Ajustes e "Gerenciar fornecedores". | Os relatórios não mostram valores em reais. Os fornecedores aparecem só para consulta, sem criar, editar ou excluir. | 24/11: as três visões sem valor em reais (Evolução mostrou "Unidades em estoque hoje: 170 un"); em Fornecedores, só a lista, sem botão de cadastrar, e o toque num fornecedor não abriu a edição. | Passou |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-08 a CT-11: perfis e permissões](testes/fp2.jpg)

### 3.3 FP3 — Manter produtos

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-12 | R3 · RF07 · RF08 · FP3 | Sessão do Proprietário.<br>1. Em Produtos, tocar em "Cadastrar produto".<br>2. Preencher nome, custo, venda, estoque mínimo 6, quantidade inicial 12, categoria e fornecedor.<br>3. Tocar em "Salvar produto". | O produto aparece na lista com 12 unidades e a situação calculada pelo mínimo. | 24/11: "Biscoito recheado 130g" na lista, com 12 unidades e "Estoque normal" (mínimo 6). | Passou |
| CT-13 | R3 · R10 · RF07 · FP3 | Formulário Novo produto vazio.<br>1. Tocar em "Salvar produto" sem preencher.<br>2. Preencher só o nome e tocar de novo. | O produto não é salvo, e o formulário diz o que falta, sem perder o que já foi digitado. | 24/11: no passo 1, "Informe o nome do produto."; no passo 2, "Informe o preço de custo, maior que zero.", com o nome digitado mantido. | Passou |
| CT-14 | R4 · RN03 · FP3 | Formulário Novo produto.<br>1. Informar custo 5,00 e venda 4,00, com os outros campos preenchidos.<br>2. Tocar em "Salvar produto". | O aplicativo avisa que a venda está abaixo do custo, mas deixa salvar. | 24/11: aviso "O preço de venda está abaixo do custo. Você pode salvar assim, mas confira se é intencional."; o produto foi salvo. | Passou |
| CT-15 | R3 · RN04 · FP3 | Carga inicial.<br>1. Em Novo produto, informar o código de barras de um produto ativo (`7891234567890`, do Arroz Tipo 1 5kg).<br>2. Preencher o resto e tocar em "Salvar produto". | O cadastro é recusado, com a explicação de que o código já pertence a outro produto. | 24/11: "Já existe um produto com este código de barras (RN04)." Nada foi salvo. | Passou |
| CT-16 | R7 · RF41 · FP3 | Internet ligada.<br>1. Em Novo produto, digitar `7894900011517` no campo "Código de barras".<br>2. Tocar fora do campo. | O nome do produto é preenchido com o que o serviço externo (Open Food Facts) devolve, e a categoria vem sugerida. | 24/11: nome preenchido com "Refrigerante Coca-Cola 2Lt", categoria Bebidas marcada e o aviso "Dados sugeridos pela base externa. Confira antes de salvar." | Passou |
| CT-17 | R7 · R10 · RF42 · FP3 | Internet ligada.<br>1. Em Novo produto, digitar um código que o serviço não conhece (`0000000000017`).<br>2. Tocar fora do campo.<br>3. Completar o cadastro à mão e salvar. | O aplicativo informa que não achou o código e o cadastro segue manual, sem travar. | 24/11: "Produto não encontrado na base externa. Preencha os dados."; o cadastro manual foi salvo. | Passou |
| CT-18 | R8 · RF43 · FP3 | Novo produto.<br>1. Tocar no ícone da câmera do campo "Código de barras".<br>2. Permitir o uso da câmera.<br>3. Cancelar a leitura. | O Android pede a permissão da câmera, o leitor abre com a imagem da câmera e, ao cancelar, o formulário volta como estava. | 24/11: o Android pediu a permissão da câmera; o leitor abriu com "Aponte para o código de barras" e o botão Cancelar; ao cancelar, o formulário voltou como estava. | Passou |
| CT-19 | R8 · R7 · RF43 · FP3 | Aparelho com câmera de verdade.<br>1. Em Novo produto, abrir o leitor.<br>2. Apontar para o código de barras de uma embalagem. | O leitor fecha sozinho, o código entra no campo e o nome vem preenchido. | — | Não executado (o emulador não tem câmera de verdade; ver a seção 8) |
| CT-20 | R9 · RF29 · FP3 | Carga inicial.<br>1. Em Produtos, buscar "sabonete".<br>2. Limpar e buscar o código `7891234567894`. | Nos dois casos a lista mostra só o Sabonete 90g. | 24/11: a busca por "sabonete" e a busca pelo código mostraram só o Sabonete 90g. | Passou |
| CT-21 | R9 · RF30 · RF24 · FP3 | Carga inicial.<br>1. Em Produtos, tocar nos filtros Críticos, Baixos e Vencendo, um por vez. | Cada filtro mostra só os produtos daquela situação, e a quantidade ao lado do nome do filtro bate com a lista. | 24/11: Críticos (0) mostrou "Nenhum produto nesta situação."; Baixos (2) mostrou Refrigerante Cola 2L e Sabonete 90g; Vencendo (1) mostrou Sabonete 90g. | Passou |
| CT-22 | R3 · RF10 · FP3 | Sessão do Proprietário.<br>1. Abrir um produto e tocar em "Editar produto".<br>2. Trocar o nome e o preço de venda e salvar. | Os detalhes mostram o nome e o preço novos. A quantidade em estoque não é editável no formulário: só muda por movimentação. | 24/11: os detalhes passaram a mostrar "Produto editado" e venda 3,50; o formulário de edição não tem campo de quantidade. | Passou |
| CT-23 | R3 · RN10 · RF12 · RF13 · FP3 | Sessão do Proprietário; produto com custo 1,20 e venda 2,50.<br>1. Abrir os detalhes do produto. | Aparecem os dados do produto, a margem em reais e em percentual (1,30 e 52,0%) e as movimentações recentes. | 24/11: custo R$ 1,20, venda R$ 2,50, margem R$ 1,30 (52,0%) e a entrada inicial nas movimentações. | Passou |
| CT-24 | R3 · R4 · RN12 · RF11 · FP3 | Produto com pelo menos uma venda no período.<br>1. Nos detalhes, tocar em "Desativar produto" e confirmar.<br>2. Procurar o produto em Produtos e em Movimentar.<br>3. Abrir Relatórios, Mais vendidos. | O produto sai da lista e da escolha de Movimentar, e a venda dele continua contando nos relatórios: o registro não é apagado. | 27/11: depois de vender 1 unidade de "Produto editado" e desativá-lo, a lista passou de 9 para 8 itens, sem ele; a escolha de produto de Movimentar não o mostra; Relatórios, Mais vendidos, continua com "Produto editado, 1 un. vendidas". | Passou |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-12 a CT-18: cadastro de produto](testes/fp3a.jpg)

![Capturas dos casos CT-20 a CT-24: busca, filtros, edição, detalhes e desativação](testes/fp3b.jpg)

### 3.4 FP4 — Manter fornecedores

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-25 | R3 · RF14 · RF16 · FP4 | Sessão do Proprietário.<br>1. Em Ajustes, "Gerenciar fornecedores", tocar no botão de cadastrar.<br>2. Preencher nome, telefone e e-mail e salvar.<br>3. Abrir o fornecedor criado, trocar o telefone e salvar. | O fornecedor aparece na lista e, depois da edição, com o telefone novo. | 27/11: "Fornecedor CT25" apareceu na lista com o telefone 6232221111 e, depois da edição, com 6239990000. A tela confirmou com "Fornecedor cadastrado com sucesso" e "Fornecedor atualizado com sucesso". O telefone fica como foi digitado (D-06). | Passou |
| CT-26 | R3 · R4 · RN13 · RF15 · RF16 · FP4 | Carga inicial.<br>1. Abrir um fornecedor que a lista mostra com produtos vinculados.<br>2. Tocar em "Excluir fornecedor". | A exclusão é bloqueada, e a mensagem diz quantos produtos impedem a operação. | 27/11: em "Distribuidora ABC Ltda", com 3 produtos, depois de confirmar a exclusão apareceu "Não é possível excluir: 3 produto(s) ainda estão vinculados a este fornecedor. Reatribua ou desative esses produtos antes de excluí-lo. Regra RN13.", e o fornecedor continuou na lista. | Passou |
| CT-27 | R3 · R4 · RN12 · RF16 · FP4 | Carga inicial.<br>1. Abrir um fornecedor com 0 produtos.<br>2. Tocar em "Excluir fornecedor" e confirmar. | O fornecedor sai da lista e deixa de aparecer no cadastro de produto. | 27/11: "Fornecedor Teste B1", com 0 produtos, saiu da lista depois da confirmação, e o cadastro de produto passou a oferecer só Sem fornecedor, Atacadão Central, Comercial XYZ, Distribuidora ABC Ltda e Fornecedor CT25. A tela não confirma a exclusão (D-07). | Passou |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-25 a CT-27: fornecedores](testes/fp4.jpg)

### 3.5 FP5 — Registrar entrada e saída

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-28 | R3 · RF18 · RF20 · RF22 · FP5 | Carga inicial.<br>1. Em Movimentar, escolher Entrada e um produto.<br>2. Quantidade 10, motivo "Compra de fornecedor".<br>3. Ler a previsão e tocar em "Registrar entrada". | Antes de confirmar, a previsão mostra o saldo atual e o saldo depois. Ao registrar, o saldo sobe 10 e a entrada aparece no histórico do produto. | 27/11: Feijão Preto 1kg. A previsão mostrou "Estoque atual: 30 unidades" e "Depois: 40 unidades (estoque normal)"; ao registrar, "Entrada registrada: 10 un. de Feijão Preto 1kg. Novo saldo: 40 unidades.". A entrada está no histórico (CT-32). | Passou |
| CT-29 | R3 · RF19 · RF20 · RF22 · FP5 | Carga inicial.<br>1. Em Movimentar, escolher Saída e um produto.<br>2. Quantidade 2, motivo "Venda".<br>3. Tocar em "Registrar saída". | O saldo baixa 2 e a saída aparece no histórico do produto. | 27/11: no mesmo produto, "Saída registrada: 2 un. de Feijão Preto 1kg. Novo saldo: 38 unidades.". A saída está no histórico (CT-32). | Passou |
| CT-30 | R4 · RN06 · RF21 · FP5 | Produto com saldo conhecido.<br>1. Em Movimentar, escolher Saída e o produto.<br>2. Informar uma quantidade maior que o saldo. | A saída é bloqueada, com a explicação do motivo, e o saldo não muda. | 27/11: "Produto do operador", com 5 unidades, e quantidade 6: a tela mostrou "Não é possível registrar esta saída. A quantidade informada (6) é maior que o estoque disponível (5).", o toque em "Registrar saída" não registrou nada e o estoque continuou em 5. | Passou |
| CT-31 | R4 · RN07 · FP5 | Carga inicial; Refrigerante Cola 2L com 25 unidades e mínimo 20.<br>1. Em Movimentar, Saída, escolher o produto.<br>2. Quantidade 5, motivo "Venda".<br>3. Ler a previsão e registrar. | Antes de confirmar, a previsão avisa que o estoque fica no mínimo. Depois, o produto aparece como Crítico na lista. | 27/11: com quantidade 5, a previsão mostrou "Depois: 20 unidades (estoque crítico)" e "Atenção: o produto ficará com 20 unidades, no limite do estoque mínimo.". Depois do registro, o Refrigerante apareceu como Crítico na lista, e o filtro Críticos passou a 1. | Passou |
| CT-32 | R4 · RN05 · FP5 | Depois de uma entrada e de uma saída no mesmo produto.<br>1. Abrir os detalhes do produto.<br>2. Ler as movimentações. | Cada registro mostra o tipo, o motivo, a data e a hora, quem registrou, a quantidade e o saldo resultante. | 27/11: nos detalhes do Feijão Preto 1kg: "Saída, Venda, 2 unidades, 27/11/2026 às 17:48, por Teste Roteiro. Saldo após: 38." e "Entrada, Compra de fornecedor, 10 unidades, 27/11/2026 às 17:48, por Teste Roteiro. Saldo após: 40.". | Passou |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-28 a CT-32: entrada e saída](testes/fp5.jpg)

### 3.6 FP6 — Responder a alerta

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-33 | R4 · R9 · RN07 · RF25 · FP6 | Um produto em situação crítica (depois do CT-31).<br>1. No Início, tocar no cartão "No mínimo ou abaixo".<br>2. Abrir o produto da lista e tocar em "Entrada".<br>3. Registrar uma entrada que leve o saldo acima do mínimo. | O cartão abre a lista já filtrada em Críticos. Depois da entrada, o produto deixa de ser Crítico e o número do cartão baixa. | 27/11: o cartão, com 1, abriu a lista em Críticos, só com o Refrigerante Cola 2L. "Entrada", nos detalhes, levou a Movimentar com o produto escolhido. Depois da entrada de 6 unidades (saldo 26), o cartão do Início baixou para 0. Com o filtro, a linha acima da lista seguiu dizendo "8 itens" (D-04). | Passou |
| CT-34 | R4 · RN11 · RF26 · RF28 · FP6 | Carga inicial, que tem um produto com validade próxima.<br>1. Ver o cartão "Vencendo" no Início.<br>2. Em Ajustes, trocar o prazo do alerta de vencimento para 7 e para 30 dias.<br>3. Voltar ao Início a cada troca. | O título do cartão e a contagem acompanham o prazo escolhido, e o filtro Vencendo da lista mostra os mesmos produtos. | 27/11: com 7 dias, o cartão mostrou "Vencendo em 7 dias" com 0, e o filtro Vencendo, "Nenhum produto nesta situação."; com 30 dias, "Vencendo em 30 dias" com 1, e o filtro listou o Sabonete 90g, que vence em 9 dias. | Passou |
| CT-35 | R8 · RF27 · FP6 | Carga inicial.<br>1. Em Ajustes, ligar "Notificações" e permitir quando o Android perguntar.<br>2. Registrar a saída do CT-31.<br>3. Abrir a barra de notificações e tocar na notificação. | Chega a notificação de estoque crítico com o nome do produto, e o toque abre a lista de produtos filtrada em Críticos. | 27/11: o Android pediu a permissão, que foi dada. A saída de 5 unidades do Sabonete 90g (saldo 15, mínimo 15) gerou a notificação "Estoque crítico: Sabonete 90g ficou com estoque crítico: 15 unidades, mínimo 15.". O toque abriu Produtos em Críticos, só com o Sabonete. O produto usado foi o Sabonete, não o do CT-31, que já tinha saído do mínimo. | Passou |
| CT-36 | R8 · RF27 · FP6 | Notificações ligadas; produto dentro do prazo de vencimento.<br>1. Esperar o horário do resumo diário (9h). | Chega a notificação com o resumo dos produtos perto do vencimento. | — | Não executado (depende do horário das 9h; ver a seção 8) |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-33 a CT-35: alertas e notificação](testes/fp6.jpg)

### 3.7 FP7 — Consultar desempenho

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-37 | R9 · RN08 · RF32 · FP7 | Carga inicial; sessão do Proprietário.<br>1. Abrir o Início. | O painel mostra o total de produtos ativos, o valor total do estoque (soma de quantidade vezes custo de cada produto), os produtos no mínimo ou abaixo e os que estão vencendo. | 27/11: "Valor total do estoque: R$ 1.201,20", com 8 produtos ativos, 1 no mínimo ou abaixo e 1 vencendo. A soma de quantidade vezes custo dá o mesmo valor: 720,00 + 247,00 + 104,00 + 72,00 + 18,00 (os cinco da carga inicial) + 25,20 + 15,00 + 0,00 (os três criados nos testes, com o custo lido nos detalhes). | Passou |
| CT-38 | R9 · RF33 · RF34 · FP7 | Pelo menos uma venda registrada.<br>1. Abrir Relatórios, Mais vendidos, e trocar o período entre 7, 30 e 90 dias.<br>2. Abrir Baixo giro. | Mais vendidos lista os produtos com saída no período, do maior para o menor. Baixo giro lista os produtos parados, com o tempo desde a última saída. | 27/11: Mais vendidos, em 7, 30 e 90 dias: Refrigerante Cola 2L (5), Sabonete 90g (5), Arroz Tipo 1 5kg (2), Feijão Preto 1kg (2) e Produto editado (1), do maior para o menor. As vendas são todas de 27/11, então os três períodos mostram a mesma lista. Baixo giro mostrou "Nenhum produto com estoque está parado há mais de 7 dias." (e o mesmo com 30 e 90): nenhum produto do emulador tem mais de 3 dias, então a lista com produtos parados não pôde ser vista. | Passou em parte (ver a seção 8) |
| CT-39 | R9 · FP7 | Sessão do Proprietário.<br>1. Em Relatórios, abrir Evolução.<br>2. Tocar em "Compartilhar relatório". | Evolução mostra o valor do estoque ao longo do período. O compartilhamento abre a folha do Android, com o texto do relatório. | 27/11: Evolução mostrou "Valor do estoque hoje: R$ 1.201,20" e seis pontos nos últimos 7 dias, de R$ 0,00 (antes da instalação) a R$ 1.201,20. "Compartilhar relatório" abriu a folha do Android com o texto "StockEasy — relatório dos últimos 7 dias", os mais vendidos, o baixo giro e o estoque de hoje. O ponto de um dia atrás não conta um produto desativado depois (D-12). | Passou |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-37 a CT-39: Início e relatórios](testes/fp7.jpg)

### 3.8 FP8 — Usar sem internet e sincronizar

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-40 | R5 · RF36 · RF37 · FP8 | Sessão da conta criada no CT-01, com tudo enviado.<br>1. Desligar a internet do aparelho.<br>2. Registrar uma venda em Movimentar.<br>3. Voltar ao Início. | A venda é registrada normalmente, e o Início avisa que há 1 registro aguardando envio ao servidor. | 27/11: sem internet, "Saída registrada: 1 un. de Detergente Líquido 500ml. Novo saldo: 39 unidades.". O Início mostrou o ícone e o aviso de sem internet e "1 registro aguardando envio ao servidor. Ele vai sozinho quando houver internet." (capturas). Refeito no APK do commit `b0d7c3b`, com 1 unidade de Arroz Tipo 1 5kg: o mesmo resultado. | Passou |
| CT-41 | R6 · RF39 · FP8 | Depois do CT-40.<br>1. Ligar a internet.<br>2. Abrir Ajustes depois de alguns segundos. | O registro pendente é enviado sem ação do usuário, e o cartão Sincronização mostra que tudo foi enviado, com o horário. | 27/11, no mesmo APK: com a internet de volta e sem toque, Ajustes passou de "1 registro aguardando envio" para "Tudo enviado ao servidor. Última sincronização: hoje, 18:14." e mostrou "Sincronização concluída. 1 enviado e 1 recebido.". Na primeira execução, no APK anterior, apareceu o D-13. | Passou |
| CT-42 | R6 · RF40 · FP8 | Sessão da conta criada no CT-01; internet ligada.<br>1. Em Ajustes, tocar em "Sincronizar agora". | O botão mostra que está sincronizando e, ao terminar, aparece o aviso com o resultado. | 27/11: logo depois do toque, o botão mostrou o indicador e "Sincronizando..."; ao terminar, "Sincronização concluída. Tudo já estava em dia.". | Passou |
| CT-43 | R5 · R2 · FP8 | Conta que já entrou neste aparelho; sessão encerrada.<br>1. Desligar a internet.<br>2. Entrar com o e-mail e a senha. | O acesso funciona sem internet, e os dados do aparelho aparecem. | 27/11: com a internet desligada, a conta entrou, e o Início mostrou "Olá, Teste · Proprietário" e o valor do estoque (R$ 1.184,40). | Passou |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-40 a CT-45: uso sem internet e sincronização](testes/fp8.jpg)

### 3.9 Estados e acessibilidade

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-44 | R10 | Carga inicial.<br>1. Em Produtos, buscar um nome que não existe.<br>2. Limpar a busca e tocar num filtro sem produtos.<br>3. Abrir Relatórios e observar a abertura. | A lista vazia explica por que está vazia, com textos diferentes para busca e para filtro. Enquanto os dados carregam, aparece o indicador com uma frase. | 27/11: a busca por "xyzabc" mostrou "Nenhum produto encontrado para "xyzabc"."; o filtro Vencendo, sem produtos, mostrou "Nenhum produto nesta situação.". O indicador de carregamento de Relatórios não foi observado: a tela abre em menos tempo que o intervalo entre duas capturas. | Passou em parte (ver a seção 8) |
| CT-45 | R10 | Sessão da conta criada no CT-01.<br>1. Desligar a internet.<br>2. Em Ajustes, tocar em "Sincronizar agora". | O aplicativo não trava nem fecha: explica que não há conexão e que os registros continuam salvos no aparelho. | 27/11: sem internet, o toque em "Sincronizar agora" não travou nem fechou o aplicativo. Abaixo do cartão ficou "Sem internet. O que você registrar fica salvo no aparelho e é enviado quando a conexão voltar.". | Passou |
| CT-46 | R11 | Fonte do aparelho no tamanho máximo.<br>1. Abrir Início, Produtos, Novo produto, Movimentar e Detalhes do produto. | Os textos aparecem inteiros, sem corte e sem um elemento por cima do outro, e os botões continuam alcançáveis. | 27/11, com a fonte em 2,0: Início, Produtos e Movimentar com os textos inteiros e os botões alcançáveis. Em Detalhes do produto, o preço de venda "22,00" quebrou em duas linhas, e o título do cabeçalho apareceu como "Detalhes do produ…". Em Novo produto, o campo Validade mostrou "DD/MM/AAA", sem a última letra.<br>Reteste em 01/12: "22,00" numa linha só; Estoque mínimo e Validade um embaixo do outro, com "DD/MM/AAAA" inteiro. O título do cabeçalho segue cortado (justificado no D-09). | Corrigido e retestado (D-09) |
| CT-47 | R11 | Fonte normal.<br>1. Em cada uma das 11 telas, listar os elementos tocáveis com o nome que o leitor de tela recebe e o tamanho da área de toque. | Todo elemento tocável tem nome e pelo menos 48 dp de altura e de largura. | 27/11: nas 11 telas (Entrar 6 elementos tocáveis, Criar conta 9, Recuperar senha 4, Início 7, Produtos 19, Novo produto 23, Detalhes do produto 10, Movimentar 16, Relatórios 17, Ajustes 13, Fornecedores 12), todos têm nome e 48 dp ou mais, vistos com a tela rolada até cada um ficar inteiro, menos um: o interruptor dentro da linha "Notificações", em Ajustes, com 46 × 27 dp e sem nome. O nome das abas começa por vírgula (D-02).<br>Reteste em 01/12: as abas chegam ao leitor de tela como "Início", "Produtos", "Movimentar", "Relatórios" e "Ajustes"; o interruptor segue como estava (justificado no D-10). | Falhou (D-10, justificado) |

Evidências (o nome embaixo de cada captura é o do caso):  
![Capturas dos casos CT-44, CT-46 e CT-47: listas vazias, fonte no máximo e a tela Criar conta](testes/estados.jpg)

### 3.10 Verificações por inspeção

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-48 | R12 | Código do ramo testado.<br>1. Listar, nas telas (`app/src/screens`), as importações de repositórios e de banco.<br>2. Listar, nos serviços, as importações de telas. | As telas falam só com os serviços, e os serviços não conhecem as telas: três camadas com dependência em sentido único, como o [`03-arquitetura.md`](03-arquitetura.md) descreve. | 27/11, commit `b0d7c3b`: nenhuma tela importa repositório ou banco; nenhum repositório importa serviço ou tela. Nos serviços, uma importação: `notificacoesService.ts` usa o tipo `FiltroProdutos`, de `navigation/rotas.ts`.<br>Reteste em 01/12, commit `cf87949`: nenhum serviço importa da navegação, das telas ou dos componentes. | Corrigido e retestado (D-11) |
| CT-49 | R13 | Repositório no GitHub.<br>1. Contar os commits por autor no ramo principal.<br>2. Ver a distribuição dos commits pelas semanas e a integração por pull request. | Histórico com commits ao longo dos ciclos, mensagens descritivas e integração por pull request revisado, distribuído entre os integrantes. | 27/11, ramo principal no GitHub: 76 commits em cinco semanas (12, 8, 27, 27 e 2), com mensagens descritivas; 4 pull requests com merge, os dois de 10/11 com uma revisão cada. Todos os commits são de um integrante só. | Falhou (ver a seção 8) |
| CT-50 | R14 | Ramo testado.<br>1. Gerar o APK de release assinado.<br>2. Instalar num aparelho sem o ambiente de desenvolvimento e abrir. | O APK é gerado e assinado, instala e abre na tela Entrar. | 27/11: APK de release do commit `b0d7c3b`, arquitetura arm64-v8a, assinado com a chave do projeto (CN=StockEasy, O=PUC Goias; conferido com `apksigner verify`), instalado no emulador e aberto na tela Entrar. Em celular físico não foi executado (seção 8). | Passou |

### 3.11 Mudanças do Ciclo 4

Um caso para cada mudança que entrou no aplicativo em 27/11 e fechou critério do [`05-backlog.md`](05-backlog.md).

| Caso | Cobre | Pré-condição e passos | Resultado esperado | Resultado obtido | Situação |
| --- | --- | --- | --- | --- | --- |
| CT-51 | R3 · R10 | Sessão do Proprietário.<br>1. Cadastrar um produto.<br>2. Editar o produto e salvar.<br>3. Desativar o produto.<br>4. Em Fornecedores, cadastrar um fornecedor e depois editar. | Depois de cada passo, a tela mostra a confirmação do que foi feito. | 01/12: "Produto cadastrado com sucesso", "Produto atualizado com sucesso", "Produto desativado com sucesso", "Fornecedor cadastrado com sucesso" e "Fornecedor atualizado com sucesso". Em 27/11 foi visto também que o aviso some ao sair da tela e voltar. | Passou |
| CT-52 | R9 | Pelo menos uma venda registrada.<br>1. Em Relatórios, Mais vendidos, tocar no primeiro produto. | Abrem os detalhes desse produto. | 01/12: o toque em "Refrigerante Cola 2L: 5 unidades vendidas, 1º lugar" abriu Detalhes do produto, com o Refrigerante Cola 2L. | Passou |
| CT-53 | R2 · R11 | 1. Em Entrar, digitar a senha e tocar no olho.<br>2. Em Criar conta, digitar a senha e tocar no olho do primeiro campo. | A senha começa oculta. O toque mostra a senha, e o botão passa a se chamar "Ocultar senha". Cada campo tem o seu olho. | 01/12: em Entrar, "••••••••" com "Mostrar senha" e, depois do toque, "loja1234" com "Ocultar senha". Em Criar conta, o primeiro campo mostrou a senha com "Ocultar senha", e o segundo seguiu com "Mostrar senha". | Passou |
| CT-54 | R6 · R10 | Conta criada com internet; Ajustes aberta.<br>1. Mandar o aplicativo para o segundo plano e voltar. | Sem toque, o botão mostra o indicador e "Sincronizando..." e, ao terminar, aparece o aviso com o resultado. | 01/12: o botão ficou em "Sincronizando..." enquanto o servidor acordava e, ao terminar, apareceu "Sincronização concluída. 1 enviado e 1 recebido.". Em 27/11 o mesmo foi visto ao religar a internet. | Passou |
| CT-55 | R5 · R10 | Conta criada com internet.<br>1. Desligar a internet do aparelho.<br>2. Abrir Início, Produtos e Ajustes.<br>3. Religar a internet. | Sem internet, o cabeçalho mostra o ícone com o nome "Sem internet", e o Início e Ajustes mostram o aviso. Com a internet de volta, os dois somem. | 01/12: ícone "Sem internet" em Início, Produtos e Ajustes, e o aviso "Sem internet. O que você registrar fica salvo no aparelho e é enviado quando a conexão voltar." no Início e em Ajustes. O passo 3 foi visto em 27/11, nas cinco abas; em 01/12 a rede do emulador não se refez depois de religada, e o emulador foi reiniciado. | Passou |

Evidências:  
![Capturas dos casos CT-51 a CT-54: confirmações, toque nos mais vendidos, olho da senha e sincronização em andamento](testes/ciclo4.jpg)

![Capturas do CT-55 e dos retestes de 01/12: sem internet, mensagens corrigidas, contagem com filtro, fonte no máximo e detalhes do produto certo](testes/reteste.jpg)

---

## 4. Defeitos

São 17 defeitos: 14 saíram da execução do roteiro e 3 de uma revisão do código feita em 01/12 (D-15 a D-17). Nenhum é Bloqueante; 1 é Alto, 4 são Médios e 12 são Baixos. Treze estão corrigidos. Quatro estão justificados (D-06, D-08, D-10 e D-12), e um ponto do D-09 também; as justificativas estão embaixo da tabela. A escala de severidade usada é esta:

| Severidade | Quando |
| --- | --- |
| Bloqueante | Impede concluir um fluxo principal, perde ou corrompe dado, ou fecha o aplicativo |
| Alta | O fluxo termina, mas com resultado errado, regra de negócio violada ou sem saída clara para o usuário |
| Média | Atrapalha (mensagem confusa, passo a mais, estado sem indicação), com contorno simples |
| Baixa | Texto ou aparência, sem efeito no uso |

| Defeito | Severidade | Origem | Descrição e como reproduzir | Situação | Correção ou justificativa | Reteste |
| --- | --- | --- | --- | --- | --- | --- |
| D-01 | Baixa | CT-15, CT-26 | Mensagens ao usuário traziam o código interno da regra: "(RN04)" no código de barras repetido, "Regra RN13." ao bloquear a exclusão do fornecedor, "(RN13)" no aviso da tela Fornecedores e "(RN01)" no texto de Ajustes sobre os perfis. | Corrigido | `fix(textos): mensagens sem o codigo da regra e com singular e plural certos` (`4aaa603`) | 01/12: "Já existe um produto com este código de barras."; "Não é possível excluir: 3 produtos ainda estão vinculados a este fornecedor…"; Ajustes e Fornecedores sem código |
| D-02 | Baixa | CT-47 | Para o leitor de tela, o nome das cinco abas começava por vírgula (", Início"). | Corrigido | `fix(navegacao): nome das abas sem virgula para o leitor de tela` (`eee8780`) | 01/12: "Início", "Produtos", "Movimentar", "Relatórios" e "Ajustes" |
| D-03 | Baixa | CT-24, CT-26, CT-33, CT-39 | Plural errado com 1: "Novo saldo: 1 unidades", "1 produtos" nos cartões do Início (nome lido pelo leitor de tela), "1 un. vendidas", "há 1 dias"; e "3 produto(s)" na mensagem do fornecedor. | Corrigido | O mesmo commit do D-01 (`4aaa603`), com a função `contar` e teste | 01/12: "1 produto" nos cartões; "Depois: 1 unidade"; "Novo saldo: 1 unidade". O "1 un. vendida" não pôde ser visto: nenhum dos cinco mais vendidos tinha 1. A revisão do código achou mais um ponto, "1 dias parado" no baixo giro, corrigido em `89143e1` |
| D-04 | Baixa | CT-33, CT-44 | Em Produtos, com um filtro escolhido, a linha acima da lista continuava mostrando o total ("8 itens" com 1 produto na lista). | Corrigido | `fix(produtos): a linha de itens acompanha o filtro escolhido` (`94fc4f4`) | 01/12: "1 item" com o filtro Críticos e "8 itens" sem filtro |
| D-05 | Baixa | CT-30 | Em Movimentar, o aviso de sucesso da movimentação anterior continuava na tela depois de trocar de produto. | Corrigido | `fix(movimentar): a confirmacao anterior sai ao trocar de produto ou de tipo` (`95238ba`) | 01/12: o aviso saiu ao escolher outro produto |
| D-06 | Baixa | CT-25 | O telefone do fornecedor fica como foi digitado ("6232221111"), sem o formato do exemplo "(62) 3333-4444". | Justificado | Ver a justificativa J1 | — |
| D-07 | Baixa | CT-27 | Depois de excluir um fornecedor, a tela não mostrava confirmação; o cadastro e a edição mostravam. | Corrigido | `fix(fornecedores): confirma na tela a exclusao` (`e58be84`) | 01/12: "Fornecedor excluído com sucesso" |
| D-08 | Baixa | CT-52 | Nos detalhes abertos a partir de Relatórios, o botão voltar leva à lista de Produtos, não a Relatórios. | Justificado | Ver a justificativa J2 | — |
| D-09 | Média | CT-46 | Com a fonte do aparelho no máximo: em Detalhes do produto, o preço de venda com cinco caracteres quebrava em duas linhas, e o título do cabeçalho é cortado; em Novo produto, o campo Validade cortava a última letra. | Corrigido, com um ponto justificado | `fix(acessibilidade): preco e validade inteiros com a letra do aparelho no maximo` (`2b03d36`). O título cortado: ver a justificativa J3 | 01/12: "22,00" numa linha; "DD/MM/AAAA" inteiro |
| D-10 | Baixa | CT-47 | Em Ajustes, o interruptor de Notificações é tocável por si, com 46 × 27 dp e sem nome. | Justificado | Ver a justificativa J4 | — |
| D-11 | Baixa | CT-48 | `notificacoesService.ts` importava o tipo `FiltroProdutos` de `navigation/rotas.ts`: um serviço dependia de um arquivo da navegação. | Corrigido | `refactor(tipos): o filtro de produtos sai da navegacao e vai para o dominio` (`cf87949`) | 01/12: nenhum serviço importa da navegação |
| D-12 | Baixa | CT-39 | Em Relatórios, Evolução, os valores dos dias passados não contam o produto que foi desativado depois: o ponto de 26/11 mostrou R$ 1.181,20, e o Início mostrava R$ 1.184,20 antes da desativação. A consulta soma só os produtos ativos (`app/src/repositories/relatorioRepository.ts`). | Justificado | Ver a justificativa J5 | — |
| D-13 | Média | CT-42, 27/11 | Com a rede ligada, o aplicativo pedia uma sincronização a cada aviso de mudança de sinal do Android: com a tela Ajustes parada, pelo menos 6 em 129 segundos. | Corrigido | `fix(sincronizacao): sincroniza quando a internet volta, nao a cada aviso de sinal` (`f37d70c`), com quatro testes novos | 27/11: nenhuma em 50 segundos; CT-40 e CT-41 passaram |
| D-14 | Baixa | CT-41, 27/11 | O aviso de resultado da sincronização ficava em Ajustes depois de sair da tela e voltar, mesmo com sincronizações mais novas no meio. | Corrigido | `fix(ajustes): o resultado da sincronizacao sai ao sair da tela` (`b0d7c3b`) | 27/11: CT-41 e CT-42 passaram |
| D-15 | Alta | Revisão do código, 01/12 | Com os detalhes de um produto abertos na aba Produtos, tocar em outro produto nos mais vendidos de Relatórios: a tela recebia o produto novo e seguia mostrando o anterior até a carga terminar, com os botões já agindo no novo. Se a carga falhasse, o anterior ficava na tela. | Corrigido | `fix(produtos): os detalhes nao mostram o produto anterior ao receber outro` (`4c41c6c`) | 01/12: com o Feijão Preto 1kg aberto, o toque no Arroz Tipo 1 5kg mostrou os detalhes do Arroz |
| D-16 | Média | Revisão do código, 01/12 | Em Ajustes, o resultado "sem internet" de "Sincronizar agora" era sempre dispensado, contando com o aviso de sem internet. Se as duas leituras da rede divergissem, o toque ficaria sem resposta na tela. | Corrigido | `fix(ajustes): Sincronizar agora sempre responde na tela` (`7cf8afd`) | Não reproduzido no emulador (as duas leituras não divergiram); conferido no código. O CT-45 cobre o caso comum |
| D-17 | Média | Revisão do código, 01/12 | Um erro numa tela que acompanha a sincronização viraria falha de sincronização: o aviso de começo rodava dentro do bloco que trata as falhas do envio. | Corrigido | `fix(sincronizacao): erro de uma tela nao interrompe a sincronizacao` (`55610f0`), com teste | 01/12: teste automatizado novo |

**Justificativas**, registradas e aprovadas pela equipe em 01/12/2026:

- **J1 (D-06), telefone sem formato.** Motivo: o campo aceita telefone fixo, celular e ramal, e uma máscara única erraria parte deles. Impacto: só aparência; o número fica como a pessoa digitou. Contorno: digitar já com o formato desejado.
- **J2 (D-08), voltar dos detalhes abertos em Relatórios.** Motivo: os detalhes pertencem à aba Produtos, e o voltar segue a pilha dessa aba, que é o comportamento padrão da navegação por abas. Impacto: um toque a mais para voltar a Relatórios. Contorno: tocar na aba Relatórios, que continua onde estava.
- **J3 (D-09), título "Detalhes do produto" cortado com a fonte no máximo.** Motivo: o cabeçalho é o do Android, que corta o título com reticências quando ele não cabe. Impacto: o título aparece como "Detalhes do produ…"; o nome do produto vem inteiro logo abaixo. Contorno: nenhum necessário.
- **J4 (D-10), interruptor de Notificações.** Motivo: o controle é a linha inteira, que tem mais de 48 dp, o nome "Notificações" e o papel de interruptor; o interruptor desenhado dentro dela está marcado para o leitor de tela ignorar e, tocado, faz o mesmo que a linha. Impacto: nenhum no uso por toque. Fica para conferir com o leitor de tela ligado (seção 6).
- **J5 (D-12), evolução sem o produto desativado.** Motivo: a série é calculada a partir dos produtos ativos de hoje; contar os desativados pediria guardar o valor do estoque dia a dia. Impacto: depois de desativar um produto com saldo, os pontos passados ficam menores do que eram; o valor de hoje, que é o que o comerciante usa, está certo. Fica declarado como limitação no [`app/README`](../app/README.md).

---

## 5. Sessões de usabilidade

A preencher quando as fichas voltarem.

---

## 6. Leitor de tela

A preencher quando as fichas voltarem.

---

## 7. Testes automatizados

Além do roteiro manual, o aplicativo tem testes automatizados que rodam sem emulador. Em 01/12/2026, no commit `89143e1`, `npm test` executou 165 testes, todos passando.

| Grupo | Arquivos | Testes |
| --- | --- | --- |
| Regras de negócio | `regras.test.mjs` | 88 |
| Banco local (serviços, repositórios e migrações) | `cadastro`, `estoque`, `migracao`, `produto` e `relatorio` | 31 |
| Sincronização, rede e serviço externo | `autenticacao-remota`, `sincronizacao`, `rede` e `produto-externo` | 40 |
| Notificações | `notificacoes.test.mjs` | 6 |

Eles cobrem as regras e os serviços; as telas são cobertas pelo roteiro da seção 3. Como rodar está no [`app/README`](../app/README.md).

---

## 8. Limites desta verificação

O roteiro foi executado num emulador, com os toques dados por comando e o resultado conferido na tela e por captura. O que ele não mostra:

- **Câmera de verdade (CT-19).** O emulador não lê o código de barras de uma embalagem. Foi testado o que ele permite: o leitor abre, pede a permissão e fecha, e o código digitado busca o produto no serviço externo (CT-18).
- **Notificação no horário (CT-36).** O resumo das 9h depende do relógio, e o relógio do emulador não foi alterado. Foram testadas a permissão, a chave de ligar e a notificação de estoque crítico, que sai na hora (CT-35).
- **Produtos parados (CT-38).** Baixo giro só lista produto sem saída há mais dias do que o período, e nenhum produto do emulador tinha mais de 3 dias. Foi vista a mensagem de lista vazia, não a lista com produtos.
- **Indicador de carregamento (CT-44).** Com os dados no próprio aparelho, as telas abrem em menos tempo do que o intervalo entre duas capturas.
- **Histórico do repositório (CT-49).** Os 76 commits do ramo principal são de um integrante só. O caso falha no ponto "distribuído entre os integrantes" e não é defeito do aplicativo, por isso não está na seção 4.
- **Leitor de tela.** O roteiro confere os nomes e o tamanho dos elementos tocáveis (CT-47), não a leitura em voz alta. Esse teste está na seção 6.
- **Celular físico.** Toque real, tela ao sol e desempenho em aparelho simples não foram verificados.

---

## 9. Controle de versões

| Versão | Data | Alterações | Responsável |
| --- | --- | --- | --- |
| 1.0 | 24/11/2026 | Roteiro de testes funcionais com a cobertura de R1 a R14, antes da execução | Equipe StockEasy |
| 1.1 | 27/11/2026 | Resultado dos 50 casos, com as capturas; 14 defeitos registrados com severidade, 2 deles corrigidos e retestados; limites da verificação; testes automatizados em 162 | Equipe StockEasy |
| 1.2 | 01/12/2026 | Treze defeitos corrigidos e quatro justificados, três deles vindos de uma revisão do código; cinco casos novos, um para cada mudança do Ciclo 4 (CT-51 a CT-55); testes automatizados em 165 | Equipe StockEasy |
