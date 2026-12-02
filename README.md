# StockEasy — Controle de Estoque Inteligente

Aplicação móvel de controle de estoque para pequenos comércios, desenvolvida como Projeto Integrador do Curso Superior de Tecnologia em Análise e Desenvolvimento de Sistemas da PUC Goiás, semestre 2026/2.

**Disciplina:** ADS1253 — Programação Orientada a Objeto com Banco de Dados
**Equipe:** StockEasy
**Repositório:** https://github.com/MatheusMitter/Projeto-Integrador-2026_2

---

## O problema

Pequenos comerciantes — mercearias, minimercados, padarias, lojas de conveniência — controlam estoque em cadernos ou planilhas desatualizadas, quando controlam. O resultado são perdas por ruptura de produtos de alto giro, capital imobilizado em itens de baixa saída e desperdício por vencimento.

O StockEasy resolve isso com registro de movimentações no celular, alerta automático de estoque mínimo e de vencimento, e visões consolidadas que mostram para onde o dinheiro do estoque está indo.

A apresentação do produto, sem jargão técnico — o que é, para quem é e o que já faz —, está em [`SOBRE-O-STOCKEASY.md`](SOBRE-O-STOCKEASY.md).

---

## Equipe e atribuições

| Integrante              | Matrícula          | Atribuição técnica                                            |
| ----------------------- | ------------------ | ------------------------------------------------------------- |
| Matheus Oliveira Mitter | 2025.1.0120.0128-3 | Retaguarda: API REST, modelagem, JDBC/DAO, autenticação       |
| Vitor Leal dos Santos   | 2025.1.0120.0071-6 | Aplicação móvel: telas, navegação, formulários e validações   |
| Felipe Milhomem Rocha   | 2025.1.0120.0024-4 | Integração: API externa, recursos nativos, persistência local |

A distribuição de responsabilidades por ciclo está em [`docs/06-gestao-do-projeto.md`](docs/06-gestao-do-projeto.md).

---

## Pilha tecnológica

| Camada             | Tecnologia                         | Justificativa resumida                                                       |
| ------------------ | ---------------------------------- | ---------------------------------------------------------------------------- |
| Aplicação móvel    | React Native com Expo (TypeScript) | Admitida pela Seção 4 do documento norteador; ciclo de desenvolvimento curto |
| Persistência local | SQLite (`expo-sqlite`)             | Operação offline com o mesmo modelo relacional do servidor                   |
| Retaguarda         | Spring Boot (Java) com API REST    | Exercita JDBC, DAO e transações, conteúdo central da ADS1253                 |
| Banco remoto       | PostgreSQL                         | Integridade referencial, _constraints_ e _triggers_                          |
| Integração externa | Open Food Facts                    | Consulta de produto por código de barras, sem chave de acesso                |
| Recurso nativo     | Câmera e notificações locais       | Leitura de código de barras e alerta de estoque crítico                      |

A justificativa completa, com as alternativas avaliadas e descartadas, está em [`docs/03-arquitetura.md`](docs/03-arquitetura.md).

---

## Estrutura do repositório

```
.
├── README.md                               # Este arquivo: visão técnica e como executar
├── SOBRE-O-STOCKEASY.md                    # O produto explicado para quem não é da área
├── api/                                    # Retaguarda (Spring Boot): autenticação e sincronização
│   ├── src/main/java/                       # Controladores, serviços, DAO com JDBC
│   ├── src/main/resources/db/migration/     # Migrações do banco (Flyway)
│   ├── Dockerfile                           # Imagem para a hospedagem
│   └── README.md
├── app/                                    # Aplicação móvel (React Native com Expo)
│   ├── src/
│   │   ├── screens/                         # Apresentação: telas
│   │   ├── components/                      # Apresentação: componentes
│   │   ├── navigation/                      # Apresentação: abas e pilha
│   │   ├── services/                        # Negócio: regras e transações
│   │   ├── repositories/                    # Persistência: SQL sobre SQLite
│   │   ├── database/                        # Persistência: esquema e conexão
│   │   ├── domain/                          # Domínio: tipos das entidades
│   │   └── theme/                           # Design system
│   ├── tests/                               # Testes das regras e do banco
│   └── README.md
├── banco/                                  # Scripts SQL do banco remoto (PostgreSQL)
│   ├── 01-esquema.sql                       # Tabelas, índices, funções e gatilhos
│   ├── 02-carga-exemplo.sql                 # Dados de exemplo
│   ├── 03-consultas.sql                     # Consultas dos indicadores e relatórios
│   └── README.md
├── docs/                                   # Documentação do projeto
│   ├── 00-LEIA-PRIMEIRO.md                  # Índice: o que é cada documento
│   ├── 01-documento-de-projeto.md           # Problema, requisitos, personas, regras de negócio
│   ├── 02-modelagem-de-dados.md             # Diagrama do banco, scripts SQL, consultas
│   ├── 03-arquitetura.md                    # Camadas, decisões técnicas, pilha justificada
│   ├── 04-prototipo.md                      # Telas, usabilidade e acessibilidade
│   ├── 05-backlog.md                        # Histórias de usuário priorizadas
│   ├── 06-gestao-do-projeto.md              # Cronograma, ciclos, responsabilidades
│   ├── 07-identidade-visual.md              # Logo, cores, letras e contraste
│   ├── 08-testes.md                         # Roteiro de testes, resultados e defeitos
│   ├── 09-conformidade.md                   # Lista de conformidade (Apêndice C)
│   ├── 10-relatorio-tecnico.md              # Relatório técnico final da N2
│   ├── 99-historico-de-revisao.md           # O que foi corrigido e por quê
│   ├── identidade-visual/                   # Arquivos do logo
│   ├── telas/                               # Capturas das 11 telas
│   └── testes/                              # Capturas da execução do roteiro
└── prototipo/                              # Protótipo navegável HTML/CSS (11 telas)
    ├── index.html                           # Ponto de entrada
    ├── styles.css
    └── README.md
```

Cinco pastas, uma pergunta cada: `app/` é o que roda no celular, `api/` é o servidor que o celular chama para sincronizar, `banco/` é o banco desse servidor, `prototipo/` é o desenho das telas, `docs/` é a explicação de tudo.

---

## Como executar

### Protótipo navegável

Não requer instalação. Abra `prototipo/index.html` em qualquer navegador:

```bash
git clone https://github.com/MatheusMitter/Projeto-Integrador-2026_2.git
cd Projeto-Integrador-2026_2/prototipo
open index.html        # macOS
# xdg-open index.html  # Linux
# start index.html     # Windows
```

Versão publicada: [matheusmitter.github.io/Projeto-Integrador-2026_2/prototipo/](https://matheusmitter.github.io/Projeto-Integrador-2026_2/prototipo/)

### Banco de dados

Os scripts executáveis estão em [`banco/`](banco/). Com PostgreSQL 14 ou superior disponível:

```bash
psql -U postgres -f banco/01-esquema.sql
psql -U postgres -d stockeasy_db -f banco/02-carga-exemplo.sql
```

A carga resulta em 5 produtos, 11 movimentações e 2 alertas, com dois produtos em situação crítica. Os alertas não são inseridos: nascem do gatilho `trigger_estoque_critico`, e é assim que se verifica que ele funciona. O detalhamento está em [`banco/README.md`](banco/README.md).

O diagrama, a justificativa de cada decisão e a análise de normalização ficam em [`docs/02-modelagem-de-dados.md`](docs/02-modelagem-de-dados.md).

O aplicativo funciona sem esse banco: ele cria o próprio esquema em SQLite na primeira execução, a partir de [`app/src/database/esquema.ts`](app/src/database/esquema.ts), e opera sem rede. O PostgreSQL é o banco da retaguarda, que aplica o mesmo esquema pelas migrações de `api/`.

### Retaguarda

Requer Java 21 e PostgreSQL 16. O Maven vem com o projeto.

```bash
cd api
cp .env.example .env          # preencha a senha do banco e um JWT_SECRET próprio
set -a; source .env; set +a
./mvnw spring-boot:run        # sobe em http://localhost:8080 e aplica as migrações
./mvnw test                   # testes de integração contra o PostgreSQL local
```

A versão de homologação está publicada em `https://projeto-integrador-2026-2.onrender.com`, com o banco no Neon. No plano gratuito, ela dorme depois de 15 minutos sem uso e leva cerca de 1 minuto para acordar. Os quatro endpoints, os comandos `curl` para testá-los e a publicação estão em [`api/README.md`](api/README.md).

### Aplicação móvel

Requer Node 22.18 ou superior. O projeto está no Expo SDK 57, com React Native 0.86.

```bash
cd app
npm install
npm run android    # gera e instala a build de desenvolvimento no emulador ou celular Android
```

A aplicação exige celular ou emulador: o módulo de banco local não tem implementação para navegador. O Expo Go das lojas não abre mais o projeto: ele acompanha só a versão mais recente do Expo, que em 10/11/2026 já é a 58, e o projeto está no SDK 57. A build de desenvolvimento não depende disso. Detalhes, Android Studio e geração do APK em [`app/README.md`](app/README.md).

Credenciais de teste, criadas pela carga inicial:

| Perfil       | E-mail                     | Senha    | Acesso                                        |
| ------------ | -------------------------- | -------- | --------------------------------------------- |
| Proprietário | proprietario@stockeasy.com | admin123 | Completo                                      |
| Operador     | operador@stockeasy.com     | admin123 | Sem custo, margem nem valor do estoque (RN01) |

Verificação:

```bash
cd app
npm run verificar          # tipos e testes, em sequência
npm run verificar-tipos    # compilação TypeScript em modo estrito
npm test                   # 165 testes: 88 das regras, 31 do banco, 40 da sincronização, da rede e do serviço externo, 6 das notificações
```

Os testes importam `app/src/services/regras.ts` diretamente, e não uma cópia das funções: uma mudança de regra sem ajuste de teste quebra a suíte. Os testes de banco rodam serviços e repositórios de verdade num SQLite em memória, com o esquema e a carga inicial do aplicativo; detalhes em [`app/README.md`](app/README.md#verificação).

Detalhes de organização, camadas e limitações em [`app/README.md`](app/README.md).

O roteiro de testes no aplicativo, com o resultado de cada caso e os defeitos, está em [`docs/08-testes.md`](docs/08-testes.md).

---

## Configuração e credenciais

Nenhuma credencial é versionada. O `.gitignore` cobre `.env`, chaves `*.pem`/`*.key`, `google-services.json`, arquivos de assinatura e artefatos de build.

As contas de acesso da carga inicial são de exemplo e valem apenas no banco local criado no aparelho: entram sem rede, mas não sincronizam. Não são exibidas na interface nem pré-preenchidas no formulário de acesso. Uma conta criada no aplicativo com a internet ligada é criada também na retaguarda e liga o aparelho à loja dela; a partir daí, o aparelho sincroniza.

No aparelho, a senha fica só como resumo com sal, e o token da retaguarda fica no armazenamento seguro do Android. Na retaguarda, a senha fica como resumo BCrypt. As variáveis da retaguarda estão no modelo [`api/.env.example`](api/.env.example); na hospedagem, ficam só no painel do provedor. Sem `JWT_SECRET`, a retaguarda não sobe.

---

## Administração

Variáveis e hospedagem da retaguarda, migrações do banco, carga de exemplo e perfis de usuário estão reunidos na seção 9 do relatório técnico: [`docs/10-relatorio-tecnico.md`](docs/10-relatorio-tecnico.md).

---

## Requisitos mínimos de complexidade técnica

Situação em 01/12/2026, conforme a Seção 5 do documento norteador. É a mesma da lista do Apêndice C, que traz os casos de teste de cada requisito: [`docs/09-conformidade.md`](docs/09-conformidade.md).

| Nº  | Requisito | Atendido | Onde é verificável |
| --- | --- | --- | --- |
| R1  | Mínimo de 6 telas funcionais com navegação estruturada | Sim | 11 telas em `app/src/screens/`; capturas em `docs/telas/` |
| R2  | Autenticação com 2 perfis de permissão distintos | Sim | `app/src/services/authService.ts`; perfis Proprietário e Operador |
| R3  | Manutenção completa de dados sobre 2 entidades | Sim | Produto e Fornecedor no aplicativo |
| R4  | Mínimo de 3 regras de negócio não triviais | Sim | RN01, RN06, RN07, RN12 e RN13 em `app/src/services/`, com 88 testes de regra |
| R5  | Persistência local com tratamento de ausência de conectividade | Sim | SQLite em `app/src/database/`; aviso de sem internet |
| R6  | Persistência remota com sincronização de dados | Sim | Retaguarda em `api/` (Spring Boot e PostgreSQL), publicada em homologação; `app/src/services/sincronizacaoService.ts` |
| R7  | Consumo de serviço ou interface de programação externa | Sim | Open Food Facts no cadastro de produto: `app/src/services/produtoExternoService.ts` |
| R8  | Uso de recurso nativo do dispositivo | Sim | Câmera no código de barras (`app/src/components/LeitorCodigo.tsx`) e notificações (`app/src/services/notificacoesService.ts`) |
| R9  | Listagens com filtro ou busca e visão consolidada de dados | Sim | Busca, filtro por situação, painel e relatórios por período |
| R10 | Tratamento de erros e indicação de estados de interface | Sim | Erro explicado, lista vazia com o motivo, carregamento e confirmação |
| R11 | Usabilidade e acessibilidade conforme diretrizes da plataforma | Parcial | Feito: nomes para o leitor de tela, toque de 48 dp, contraste e fonte no máximo nas 11 telas. Falta: o teste com o leitor de tela ligado e as sessões com usuários |
| R12 | Organização do código em camadas, sem credenciais versionadas | Sim | Três camadas em `app/src/`; nenhuma credencial no repositório |
| R13 | Repositório Git com histórico distribuído e README | Parcial | Feito: README, mensagens descritivas e pull requests. Falta: o histórico distribuído; os commits do ramo principal são de um integrante |
| R14 | Pacote instalável gerado e testado em dispositivo físico | Parcial | Feito: APK de release assinado, testado em emulador. Falta: o teste em celular físico |

---

## Cronograma das entregas

| Marco                     | Data               | Situação      |
| ------------------------- | ------------------ | ------------- |
| Checkpoint 1              | 11/09/2026         | Entregue      |
| Entrega e apresentação N1 | 29/09 a 02/10/2026 | Entregue      |
| Checkpoint 2              | 06/11/2026         | Entregue      |
| Testes com usuários       | 09 a 13/11/2026    | Não realizados até 01/12; o material está pronto |
| Congelamento de escopo    | 27/11/2026         | Feito         |
| Documentação final        | 04/12/2026         | Em fechamento |
| Entrega e apresentação N2 | 07 a 11/12/2026    | Planejado     |

---

## Uso de ferramentas de inteligência artificial

Conforme a Seção 9.1 do documento norteador, a equipe declara que usou ferramentas de inteligência artificial ao longo do projeto: o Claude Code, da Anthropic, e o Kiro, editor de código com assistente de IA.

Para que foram usadas:

- **Programação:** escrita e alteração de código do aplicativo e da retaguarda, a partir de especificações e pedidos da equipe.
- **Testes:** escrita de testes automatizados e execução do roteiro de testes no emulador.
- **Revisão:** revisão de código e de documentos.
- **Redação:** apoio à escrita da documentação, inclusive deste relatório.

O que é da equipe: a escolha do problema, os requisitos, as decisões de escopo e de arquitetura e a aprovação de cada desenho de tela e de cada mudança. A equipe responde integralmente pelo conteúdo entregue.

A mesma declaração está na seção 8 do relatório técnico: [`docs/10-relatorio-tecnico.md`](docs/10-relatorio-tecnico.md).

---

## Licença e uso acadêmico

Projeto acadêmico sem fins comerciais, produzido para a disciplina ADS1253 da PUC Goiás. Os documentos normativos da disciplina não são redistribuídos neste repositório.
