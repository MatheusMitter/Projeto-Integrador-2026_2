# Relatório Técnico Final — StockEasy

**Projeto Integrador · ADS 2026/2 · PUC Goiás**
**Equipe:** StockEasy · **Entrega:** N2 — 07 a 11/12/2026
**Versão:** 1.1 — 02/12/2026

Segue a ordem do Apêndice A.2 do documento norteador. É um documento de síntese: resume o estado do projeto e aponta para os documentos do repositório, onde está o detalhe. Os casos `CT-nn` e os defeitos `D-nn` são os do [`08-testes.md`](08-testes.md).

---

## Identificação

| Campo | Preenchimento |
| --- | --- |
| Nome da equipe | StockEasy |
| Domínio do problema | Gestão e produtividade — controle de estoque e inventário para pequenos comércios |
| Pilha adotada | React Native com Expo · SQLite · Spring Boot · PostgreSQL · Open Food Facts |
| Endereço do repositório | https://github.com/MatheusMitter/Projeto-Integrador-2026_2 |
| Data deste relatório | 01/12/2026 |

| Integrante | Matrícula | Atribuição técnica no projeto |
| --- | --- | --- |
| Matheus Oliveira Mitter | 2025.1.0120.0128-3 | Retaguarda: modelagem do banco, API REST, camada de persistência JDBC/DAO, autenticação e autorização |
| Vitor Leal dos Santos | 2025.1.0120.0071-6 | Aplicação móvel: telas, navegação, componentes, formulários e validações de entrada |
| Felipe Milhomem Rocha | 2025.1.0120.0024-4 | Integração: persistência local SQLite, sincronização, consumo de serviço externo, recursos nativos e testes |

A distribuição de responsabilidades por ciclo está no [`06-gestao-do-projeto.md`](06-gestao-do-projeto.md).

---

## 1. Atualização do documento de projeto e alterações de escopo

### 1.1 O que cada documento diz hoje

- **[`01-documento-de-projeto.md`](01-documento-de-projeto.md), versão 1.3.** Contexto, problema, objetivos, público-alvo e personas, 43 requisitos funcionais, 15 não funcionais e 13 regras de negócio. O objetivo geral é o mesmo da N1: um aplicativo para o pequeno comércio controlar o estoque por entradas e saídas, com alertas de reposição e de vencimento e visão consolidada, funcionando com ou sem internet.
- **[`02-modelagem-de-dados.md`](02-modelagem-de-dados.md), versão 2.3.** O modelo relacional, com sete tabelas no PostgreSQL da retaguarda, e o banco SQLite do aparelho, que implementa seis delas com as colunas de sincronização; traz a justificativa de cada decisão.
- **[`03-arquitetura.md`](03-arquitetura.md), versão 1.4.** Arquitetura em camadas, com o aparelho como base de trabalho e o servidor como ponto de sincronização, e doze decisões registradas com motivo e custo.
- **[`04-prototipo.md`](04-prototipo.md), versão 1.2.** O protótipo navegável da N1, com as 11 telas e os fluxos, e o registro de que a identidade visual passou a valer no aplicativo.
- **[`05-backlog.md`](05-backlog.md), versão 2.5.** Trinta histórias de usuário em dez épicos. Dos critérios de aceite, 139 estão conferidos no aplicativo e 5 seguem abertos, todos das sessões com usuários. O que não entra nesta versão está listado em cada história.
- **[`06-gestao-do-projeto.md`](06-gestao-do-projeto.md), versão 1.7.** A ficha do Apêndice B, com o registro de cada ciclo, e o quadro do backlog no GitHub Projects.
- **[`07-identidade-visual.md`](07-identidade-visual.md).** Logo, cores, letras e medidas, com o contraste de cada par de cores. Está aplicada nas 11 telas desde 10/11/2026.

Dois documentos nasceram nesta entrega: o [`08-testes.md`](08-testes.md), com o roteiro executado e os defeitos, e o [`09-conformidade.md`](09-conformidade.md), com a lista do Apêndice C.

### 1.2 Alterações desde a N1

| O que mudou | Quando | Por quê | Onde está registrado |
| --- | --- | --- | --- |
| O perfil deixou de ser escolhido no cadastro: o primeiro usuário da loja é o proprietário, e os seguintes entram como operador | 14/10/2026 | Com o perfil no formulário, um operador criaria uma segunda conta de proprietário e veria custo e margem, contra a regra RN01 | `01`, versão 1.3 (RF01); `app/README.md`, "Limitações declaradas" |
| Na sincronização, a divergência de estoque vira alerta de ajuste em vez de recusa, e a ordem das alterações segue a hora do servidor | 14/10/2026 | A venda feita sem internet já aconteceu, e o relógio do aparelho erra | `01`, versão 1.2 (RN06 e RN09); `03`, decisões DA09 e DA10 |
| O aplicativo passou do Expo SDK 51 para o 57 | 14/10/2026 | O Expo Go das lojas deixou de abrir projetos no SDK 51; o projeto passou a ter a sua própria build | `06`, registro do Ciclo 2 |
| A retaguarda usa Spring Boot 3.5, e a homologação fica no Render, com o banco no Neon | 03/11/2026 | Versão com bibliotecas já testadas entre si, dentro do prazo do Ciclo 3; hospedagem gratuita | `03`, versão 1.3 (DA12 e seção 11) |
| Identidade visual definida e aplicada nas 11 telas | 19/10 e 10/11/2026 | O protótipo da N1 não tinha identidade própria nem conferência de contraste | `07`; `04`, versões 1.1 e 1.2 |
| Backlog conferido no aplicativo: 39 critérios de aceite foram para "Fora desta versão" | 10/11/2026 | Não cabiam até a entrega e não afetam os requisitos R1 a R14. Exemplos: link de recuperação de senha por e-mail, administração das contas de operador, foto do produto | `05`, versão 2.4, na lista de cada história |
| Cinco mudanças do Ciclo 4 fecharam 9 critérios: confirmação depois de salvar, toque nos mais vendidos, mostrar e ocultar a senha, indicador de sincronização e aviso de sem internet | 27/11/2026 | Eram os critérios previstos para o Ciclo 4 | `05`, versão 2.5; `08`, casos CT-51 a CT-55 |
| Recuperar os dados da loja num celular recém-instalado ficou fora desta versão | 01/12/2026 | A correção desenhada apaga dados do aparelho e pedia um ciclo próprio de testes | `05`, versão 2.5 (US25); `app/README.md` |
| O roteiro de testes foi executado em emulador, não em dispositivo físico | 01/12/2026 | O teste em celular físico não foi feito até esta data | `05`, versão 2.5 (US28); `08`, seção 8; `09`, R14 |

---

## 2. Funcionalidades implementadas e requisitos R1 a R14

A situação de cada requisito, com o caminho para conferir, está no [`09-conformidade.md`](09-conformidade.md). Aqui, o que o aplicativo faz e o requisito que cada parte atende.

| Funcionalidade | Requisito | Onde está |
| --- | --- | --- |
| Onze telas, em cinco abas e duas pilhas de navegação | R1 | `app/src/screens/`; `app/src/navigation/Navegacao.tsx` |
| Criar conta, entrar e sair; dois perfis, Proprietário e Operador; o Operador não vê custo, margem nem valor do estoque | R2, R4 (RN01) | `app/src/services/authService.ts`; `app/src/services/regras.ts` |
| Produtos: cadastrar, buscar, editar e desativar, com confirmação na tela | R3 | `app/src/services/produtoService.ts` |
| Fornecedores: cadastrar, editar e excluir; a exclusão é bloqueada enquanto houver produto vinculado | R3, R4 (RN13) | `app/src/services/cadastroService.ts` |
| Entrada e saída de estoque, com a previsão do saldo antes de registrar; saída maior que o saldo é bloqueada | R4 (RN06) | `app/src/services/estoqueService.ts` |
| Situação do estoque (crítico, baixo, normal, excesso) e alerta ao chegar ao mínimo | R4 (RN07) | `app/src/services/regras.ts` |
| Produto e fornecedor saem das listas sem ser apagados; o histórico continua | R4 (RN12) | `app/src/services/produtoService.ts` |
| Banco no aparelho; o aplicativo funciona sem internet e avisa quando está sem ela | R5 | `app/src/database/`; `app/src/services/rede.ts` |
| Retaguarda com contas, envio e download; sincronização automática ao entrar, ao salvar e quando a internet volta, e manual em Ajustes | R6 | `api/`; `app/src/services/sincronizacaoService.ts` |
| Nome do produto sugerido pelo Open Food Facts a partir do código de barras | R7 | `app/src/services/produtoExternoService.ts` |
| Leitor de código de barras pela câmera; notificação de estoque crítico e resumo diário de vencimento | R8 | `app/src/components/LeitorCodigo.tsx`; `app/src/services/notificacoesService.ts` |
| Busca e filtros na lista de produtos; painel com valor do estoque e indicadores; relatórios de mais vendidos, baixo giro e evolução | R9 | `app/src/screens/ProdutosScreen.tsx`, `PainelScreen.tsx` e `RelatoriosScreen.tsx` |
| Erro explicado em português, lista vazia com o motivo, carregamento e confirmação do que foi feito | R10 | `app/src/components/base.tsx` |
| Nome para o leitor de tela, área de toque de 48 dp, contraste no nível AA da WCAG 2.1 e textos inteiros com a fonte no máximo | R11 | `07-identidade-visual.md`; casos CT-46 e CT-47 |
| Telas, serviços e repositórios separados; nenhuma credencial no repositório | R12 | `app/src/`; `03-arquitetura.md` |
| Repositório com README, mensagens de commit descritivas e pull requests | R13 | `README.md`; histórico do GitHub |
| APK de release assinado | R14 | `app/README.md` |

Três requisitos estão como parciais na lista de conformidade: R11 (falta o teste com o leitor de tela ligado e as sessões com usuários), R13 (todos os commits do ramo principal são de um integrante) e R14 (falta o teste em celular físico).

---

## 3. Telas e fluxos principais

### 3.1 As 11 telas

Capturas do aplicativo no commit `cf87949`, com os dados de exemplo e o proprietário de exemplo.

| Entrar | Criar conta | Recuperar senha | Início |
| --- | --- | --- | --- |
| <img src="telas/entrar.png" width="165" alt="Tela Entrar, com e-mail, senha e o botão de mostrar a senha"> | <img src="telas/criar-conta.png" width="165" alt="Tela Criar conta, com nome, e-mail e dois campos de senha"> | <img src="telas/recuperar-senha.png" width="165" alt="Tela Recuperar senha, com o campo de e-mail"> | <img src="telas/painel.png" width="165" alt="Tela Início, com o valor do estoque, os indicadores e os mais vendidos"> |

| Produtos | Detalhes do produto | Novo produto | Movimentar |
| --- | --- | --- | --- |
| <img src="telas/produtos.png" width="165" alt="Tela Produtos, com busca, filtros por situação e a lista"> | <img src="telas/produto-detalhes.png" width="165" alt="Tela Detalhes do produto, com estoque, preços, margem e movimentações"> | <img src="telas/produto-cadastro.png" width="165" alt="Tela Novo produto, com o formulário de cadastro"> | <img src="telas/movimentar.png" width="165" alt="Tela Movimentar, com o produto, a quantidade, o motivo e a previsão do saldo"> |

| Relatórios | Ajustes | Fornecedores |
| --- | --- | --- |
| <img src="telas/relatorios.png" width="165" alt="Tela Relatórios, com os mais vendidos no período"> | <img src="telas/ajustes.png" width="165" alt="Tela Ajustes, com a conta, a sincronização e as notificações"> | <img src="telas/fornecedores.png" width="165" alt="Tela Fornecedores, com a busca e a lista"> |

### 3.2 Os oito fluxos

São os fluxos que o roteiro de testes percorre. Os casos de cada um estão na seção 3 do `08-testes.md`.

1. **Primeiro uso e acesso.** A pessoa cria a conta, que nasce no servidor quando há internet, entra e chega ao Início. Em Ajustes ela sai da conta.
2. **Perfis e permissões.** O Proprietário vê custo, margem e valor do estoque. O Operador usa as mesmas telas sem esses valores, e só consulta os fornecedores.
3. **Manter produtos.** Em Produtos, o botão de mais abre o cadastro; o código de barras pode ser lido pela câmera, e o nome vem sugerido. A lista tem busca e filtros; os detalhes levam à edição e à desativação.
4. **Manter fornecedores.** Em Ajustes, "Gerenciar fornecedores" lista, cadastra e edita. A exclusão só passa quando não há produto vinculado.
5. **Registrar entrada e saída.** Em Movimentar, a pessoa escolhe o tipo, o produto, a quantidade e o motivo, lê a previsão do saldo e registra. O histórico do produto guarda quem fez.
6. **Responder a alerta.** O Início mostra quantos produtos estão no mínimo e quantos estão perto de vencer. O toque abre a lista já filtrada, e dos detalhes se chega à entrada de reposição. A notificação de estoque crítico leva à mesma lista.
7. **Consultar desempenho.** O Início resume o estoque. Relatórios mostra os mais vendidos, o baixo giro e a evolução, em 7, 30 ou 90 dias, e compartilha o resultado como texto.
8. **Usar sem internet e sincronizar.** Sem internet, tudo é gravado no aparelho, e o aplicativo avisa. Quando a internet volta, o envio acontece sozinho; em Ajustes há o botão para sincronizar na hora.

---

## 4. Arquitetura implementada e decisões técnicas

O detalhe está no [`03-arquitetura.md`](03-arquitetura.md); o modelo de dados, no [`02-modelagem-de-dados.md`](02-modelagem-de-dados.md).

**Camadas do aplicativo.** As telas (`app/src/screens/`) falam só com os serviços (`app/src/services/`), que guardam as regras de negócio e falam com os repositórios (`app/src/repositories/`), os únicos que escrevem SQL. A dependência tem sentido único: nenhum serviço conhece tela, e nenhuma tela conhece o banco (caso CT-48). As regras ficam em `regras.ts`, em funções sem efeito externo, que os 88 testes de regra chamam diretamente.

**Banco no aparelho.** O aplicativo cria o próprio banco SQLite na primeira abertura e trabalha sempre nele. Cada registro tem um identificador universal gerado no aparelho e uma marca de pendente de envio. As migrações são numeradas, e quem já tem dados abre a versão nova sem perder nada.

**Retaguarda.** Um serviço em Spring Boot, com JDBC e DAO sobre PostgreSQL e migrações pelo Flyway. Tem quatro rotas: criar conta, entrar, enviar lote e baixar alterações. Fica publicada em homologação e dorme depois de 15 minutos sem uso.

**Sincronização.** O aparelho envia o que está pendente num lote só, que o servidor aplica numa única transação, e depois baixa o que mudou desde o último corte. Reenviar o mesmo lote não duplica nada. Em conflito no mesmo cadastro vale a alteração mais recente pela hora do servidor; movimentações nunca conflitam, só se somam.

**Decisões que mais pesaram**

| Decisão | Alternativa descartada | Motivo |
| --- | --- | --- |
| O aparelho é a base de trabalho, e o servidor consolida (DA03) | Aplicativo que só funciona com internet | O estoque é registrado no depósito e no balcão, onde o sinal falha |
| A retaguarda é um serviço de sincronização (DA08) | Uma rota de inclusão, alteração e exclusão por entidade | O aplicativo nunca chama o servidor na hora da ação; o lote em transação única é o cenário que interessa |
| JDBC com DAO (DA02) | Mapeamento objeto-relacional | SQL explícito, sob controle da equipe e aderente ao conteúdo da disciplina |
| Movimentação não se edita; o erro se corrige com um ajuste (DA04) | Editar ou apagar o lançamento | Preserva a trilha de auditoria (RN05) e elimina conflito na sincronização |
| Desativar em vez de apagar (DA05) | Exclusão física | Apagar o produto invalidaria o histórico |
| A hora do servidor define a ordem, e ele recalcula o saldo (DA10) | Confiar no relógio do aparelho | Relógio de aparelho erra, e dois aparelhos sem internet chegam a saldos diferentes |
| Venda além do estoque, vinda de outro aparelho, vira alerta de divergência (DA09) | Recusar o lote | A venda já aconteceu; recusar travaria a sincronização daquele aparelho |
| No aparelho, a senha fica só como resumo, e o token, no armazenamento seguro (DA11) | Senha em texto no banco do aparelho, como era antes da migração 2 | O banco do aparelho pode ser copiado |

As doze decisões, com o custo de cada uma, estão na seção 13 do `03-arquitetura.md`.

---

## 5. Relatório de testes

O roteiro, os resultados caso a caso, as capturas e a tabela de defeitos estão no [`08-testes.md`](08-testes.md). O resumo, em 01/12/2026:

**Roteiro de testes funcionais.** São 55 casos, que cobrem os requisitos R1 a R14 e os oito fluxos, executados num emulador Android com o APK de release.

| Situação | Casos |
| --- | --- |
| Passou | 47 |
| Passou em parte | 2 |
| Falhou, corrigido e retestado | 2 |
| Falhou, com justificativa | 1 |
| Falhou, sem correção por código | 1 |
| Não executado | 2 |

Os dois casos não executados dependem do que o emulador não tem: ler um código de barras de verdade com a câmera e esperar o resumo das 9h. O caso sem correção por código é o do histórico do repositório, com todos os commits de um integrante.

**Defeitos.** Foram 17: 14 achados na execução do roteiro e 3 numa revisão do código.

| Severidade | Defeitos | Corrigidos | Justificados |
| --- | --- | --- | --- |
| Bloqueante | 0 | 0 | 0 |
| Alta | 1 | 1 | 0 |
| Média | 4 | 4 | 0 |
| Baixa | 12 | 8 | 4 |

O defeito de severidade alta foi achado na revisão do código, não no uso: com os detalhes de um produto abertos, tocar em outro produto nos mais vendidos mostrava por um instante o produto anterior (D-15). O de maior efeito achado no roteiro foi o D-13: com a rede ligada, o aplicativo pedia uma sincronização a cada mudança de sinal do Android, pelo menos seis vezes em 129 segundos com a tela parada; agora só sincroniza quando a internet volta. As quatro justificativas, todas de severidade baixa, estão na seção 4 do `08-testes.md`.

**Testes automatizados.** `npm test` executa 165 testes sem emulador: 88 das regras de negócio, 31 do banco local, 40 da sincronização, da rede e do serviço externo e 6 das notificações. Todos passam no commit `89143e1`.

---

## 6. Sessões de usabilidade e ajustes

Até 01/12/2026 as sessões com usuários não foram realizadas. O material está pronto desde 24/11: convite, termo de consentimento, cinco tarefas, ficha de observação e questionário, além do roteiro de uma verificação com leitor de tela. As seções 5 e 6 do [`08-testes.md`](08-testes.md) recebem os resultados quando as sessões acontecerem.

O que foi verificado sem participantes está nos casos CT-46 e CT-47: os textos com a fonte do aparelho no máximo, o nome de cada elemento para o leitor de tela e a área de toque. Os ajustes que saíram daí estão nos defeitos D-02, D-09 e D-10.

---

## 7. Limitações e evolução

**Limitações.** As do aplicativo estão em "Limitações declaradas", no [`app/README`](../app/README.md); as da verificação, na seção 8 do `08-testes.md`. As principais:

- **Recuperar os dados num celular novo não é automático.** O aparelho recém-instalado vem com produtos de exemplo, que colidem com os cadastros da loja no servidor. Os dados da loja continuam guardados lá.
- **Um aparelho guarda uma loja só**, e a conta criada num aparelho já ligado existe só nele, como operador. No servidor, a movimentação dessa conta fica no nome de quem ligou o aparelho.
- **A recuperação de senha não envia e-mail.** A tela existe e explica que o envio não faz parte desta versão.
- **As contas de exemplo não sincronizam**: valem só no aparelho.
- **A hospedagem gratuita dorme** depois de 15 minutos sem uso, e a primeira chamada leva cerca de 1 minuto.
- **Não roda no navegador**: o banco local exige celular ou emulador.
- **Não foi testado em celular físico nem com usuários**, como as seções 5 e 6 dizem.

**Evolução.** O que viria em seguida, na ordem em que a equipe faria:

1. Recuperação da loja no primeiro acesso de um aparelho novo, com pergunta antes de apagar qualquer registro do aparelho.
2. Contas de operador no servidor, administradas pelo proprietário. Isso resolve a autoria da movimentação no servidor e permite filtrar o custo por perfil também lá.
3. Recuperação de senha por e-mail.
4. Sessões com usuários e teste em celular físico, com os ajustes que saírem deles.
5. Itens do backlog marcados como "Fora desta versão": foto do produto, filtros por categoria e fornecedor, relatório em PDF.

---

## 8. Declaração de uso de ferramentas de inteligência artificial

Conforme a Seção 9.1 do documento norteador, a equipe declara que usou ferramentas de inteligência artificial ao longo do projeto: o Claude Code, da Anthropic, e o Kiro, editor de código com assistente de IA.

Para que foram usadas:

- **Programação:** escrita e alteração de código do aplicativo e da retaguarda, a partir de especificações e pedidos da equipe.
- **Testes:** escrita de testes automatizados e execução do roteiro de testes no emulador.
- **Revisão:** revisão de código e de documentos.
- **Redação:** apoio à escrita da documentação, inclusive deste relatório.

O que é da equipe: a escolha do problema, os requisitos, as decisões de escopo e de arquitetura e a aprovação de cada desenho de tela e de cada mudança. A equipe responde integralmente pelo conteúdo entregue.

---

## 9. Instalação, execução e administração

### 9.1 Instalar o aplicativo pronto

O pacote da entrega é o arquivo `StockEasy-N2.apk`, gerado do commit `89143e1`, com as arquiteturas `arm64-v8a` e `x86_64`. Resumo SHA-256: `d7ad500e5f0159409aa1f39d57e48f5158b7d7e3dcf89a8ef7e1b6ae9848512a`.

1. Copie o arquivo para o celular Android, ou arraste para a janela de um emulador.
2. Abra o arquivo e permita a instalação.
3. Abra o StockEasy. A primeira tela é a Entrar.

### 9.2 Credenciais de teste

O aplicativo cria duas contas de exemplo na primeira abertura. Elas valem só no aparelho e não sincronizam.

| Perfil | E-mail | Senha | Acesso |
| --- | --- | --- | --- |
| Proprietário | proprietario@stockeasy.com | admin123 | Completo |
| Operador | operador@stockeasy.com | admin123 | Sem custo, margem nem valor do estoque |

Para ver a sincronização, crie uma conta nova num aparelho recém-instalado, com a internet ligada: ela nasce no servidor como proprietária de uma loja nova.

### 9.3 Rodar do código

Aplicativo (Node 22.18 ou superior; emulador ou celular Android):

```bash
cd app
npm install
npm run android      # gera e abre a build de desenvolvimento
npm run verificar    # tipos e os 165 testes
```

Retaguarda (Java 21 e PostgreSQL 16):

```bash
cd api
cp .env.example .env          # preencha a senha do banco e um JWT_SECRET próprio
set -a; source .env; set +a
./mvnw spring-boot:run        # sobe em http://localhost:8080 e aplica as migrações
```

Como gerar o APK assinado está no [`app/README`](../app/README.md); os quatro endpoints e os comandos para testá-los, no [`api/README`](../api/README.md).

### 9.4 Administração

- **Variáveis e hospedagem.** A retaguarda lê `DB_URL`, `DB_USER`, `DB_PASSWORD` e `JWT_SECRET` do ambiente; sem o segredo ela não sobe. Em homologação, o serviço roda no Render, a partir do `Dockerfile` da pasta `api/`, e o banco fica no Neon. Senha e segredo ficam só no painel da hospedagem. O passo a passo está no `api/README.md`.
- **Migrações do banco.** No servidor, o Flyway aplica os arquivos de `api/src/main/resources/db/migration/` ao subir. No aparelho, o aplicativo aplica as próprias migrações ao abrir (`app/src/database/migracoes.ts`).
- **Carga de exemplo.** O aparelho novo nasce com cinco produtos, três fornecedores e as duas contas de exemplo. Para voltar a ela, limpe os dados do aplicativo nas configurações do Android. No servidor, a carga de exemplo do banco está em `banco/02-carga-exemplo.sql`.
- **Perfis de usuário.** O primeiro usuário de uma loja é o proprietário; os que se cadastram depois, no mesmo aparelho, entram como operador. Não há tela nem rota para promover um operador ou desativar uma conta: nesta versão isso depende de alterar o banco diretamente.
- **Antes de uma demonstração.** Abra o endereço da retaguarda uns 10 minutos antes, para ela acordar. Se a hospedagem falhar, a reserva é a retaguarda local, descrita no `api/README.md`.

---

## Referências

PONTIFÍCIA UNIVERSIDADE CATÓLICA DE GOIÁS. Escola Politécnica e de Artes. _Documento Norteador do Projeto Integrador — Desenvolvimento de Aplicação Móvel_. Versão 2.0. Goiânia, 2026.

WORLD WIDE WEB CONSORTIUM. _Web Content Accessibility Guidelines (WCAG) 2.1_. W3C Recommendation, 2018. Disponível em: https://www.w3.org/TR/WCAG21/

EXPO. _Expo Documentation_. Disponível em: https://docs.expo.dev/

VMWARE TANZU. _Spring Boot Reference Documentation_. Disponível em: https://docs.spring.io/spring-boot/index.html

OPEN FOOD FACTS. _Open Food Facts API Documentation_. Disponível em: https://openfoodfacts.github.io/openfoodfacts-server/api/

---

## Anexos

- **Anexo A** — Lista de conformidade técnica: [`09-conformidade.md`](09-conformidade.md).
- **Anexo B** — Verificação e testes: [`08-testes.md`](08-testes.md).
- **Anexo C** — Gestão do projeto, com as fichas por ciclo: [`06-gestao-do-projeto.md`](06-gestao-do-projeto.md).

---

## Controle de versões

| Versão | Data | Alterações | Responsável |
| --- | --- | --- | --- |
| 1.0 | 01/12/2026 | Versão inicial, para a entrega da N2 | Equipe StockEasy |
| 1.1 | 02/12/2026 | Seção 1.1: versão do `06-gestao-do-projeto.md` atualizada para 1.7 | Equipe StockEasy |
