# Memorial de Arquitetura — StockEasy

**Projeto Integrador · ADS 2026/2 · PUC Goiás**
Disciplina ADS1253 — Programação Orientada a Objeto com Banco de Dados
**Equipe:** StockEasy · **Entrega:** N1 — 29/09 a 02/10/2026
**Versão:** 1.1 — 14/10/2026

Atende ao item 2 da composição da N1: modelagem de dados e definição arquitetural, com justificativa da pilha tecnológica adotada.

---

## 1. A arquitetura escolhida

### 1.1 Nome

**Arquitetura em camadas (layered architecture), distribuída em cliente-servidor, com estratégia de dados offline-first e sincronização.**

São quatro decisões empilhadas, e cada uma tem nome próprio:

| Decisão                       | Nome do padrão                                                           | Onde aparece                                            |
| ----------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------- |
| Organização interna do código | **Arquitetura em camadas** — apresentação, negócio e persistência        | Nos dois lados: aplicativo e retaguarda                 |
| Distribuição entre máquinas   | **Cliente-servidor**                                                     | Aplicativo no aparelho, retaguarda em servidor próprio  |
| Estratégia de dados           | **Offline-first com sincronização**                                      | Base local completa no aparelho, consolidação posterior |
| Acesso a dados                | **DAO** (Data Access Object) na retaguarda, **Repository** no aplicativo | Camada de persistência                                  |

O padrão principal é o de camadas. Os outros três descrevem, respectivamente, como o sistema se distribui, como os dados fluem e como o banco é acessado.

### 1.2 Por que camadas

**Porque é exigência do projeto.** O requisito R12 pede "separação de responsabilidades em camadas". Não é escolha livre.

**Porque permite testar a regra sem abrir o aplicativo.** Este é o argumento prático mais forte. Os 86 testes das regras de negócio rodam em Node puro, sem emulador e sem banco de dados; outros 70 testam serviços, repositórios, migrações, a sincronização e as notificações, com banco em memória e servidor simulado, também sem emulador. Isso só é possível porque a camada de negócio não depende das outras duas: as funções recebem números e devolvem decisão. Se a regra estivesse dentro do componente de tela, testar exigiria montar a interface inteira.

**Porque isola a mudança.** Trocar de banco de dados afeta apenas a camada de persistência. Nenhuma regra, nenhuma tela e nenhum teste precisariam ser alterados. Isso não é hipótese no nosso caso: já convivemos com dois bancos, SQLite no aparelho e PostgreSQL no servidor, com o mesmo modelo relacional.

**Porque é o princípio arquitetural tratado na disciplina**, o que torna a defesa técnica coerente com o conteúdo avaliado.

A regra que sustenta o desenho: **a dependência aponta sempre para dentro.** A tela chama o serviço, o serviço chama o repositório. O inverso nunca acontece. A tela não conhece SQL e o banco não conhece regra de negócio.

### 1.3 Por que offline-first

Esta decisão não vem de preferência técnica, e sim de uma característica do lugar onde o aplicativo vai rodar.

O comerciante registra entrada de mercadoria no depósito, que é justamente onde o sinal de celular falha. Se o aplicativo dependesse de conexão para gravar, ele não funcionaria no momento de maior necessidade.

Então o aplicativo grava primeiro no banco local e continua operando. O servidor recebe depois, quando houver rede. A base local **não é cache**: é uma réplica funcional que aceita escrita, com o mesmo modelo relacional do servidor.

### 1.4 Alternativas de arquitetura consideradas e descartadas

As alternativas de _tecnologia_ estão na seção 8. Estas são as de _arquitetura_.

**Código sem separação em camadas, com a lógica dentro das telas.**
Seria mais rápido de escrever no começo. Descartada por dois motivos: o requisito R12 proíbe, e tornaria impossível testar regra de negócio sem montar a interface. Também produziria duplicação — a mesma validação reescrita em cada tela que precisasse dela.

**Clean Architecture ou arquitetura hexagonal.**
Acrescentariam camadas de casos de uso, entidades e adaptadores, com inversão de dependência por interfaces. São padrões sólidos, mas para sete entidades e um fluxo principal o custo de indireção não se paga: cada operação simples atravessaria quatro ou cinco arquivos. Descartada por excesso de estrutura para o tamanho do problema.

**Cliente magro, com toda a lógica no servidor (online-first).**
É o desenho mais comum em sistema web. Descartada porque quebra o requisito de operação sem conectividade: sem rede, o aplicativo não faria nada. Contraria diretamente a característica do ambiente de uso.

**Cache local apenas para leitura.**
Uma versão intermediária: guardar dados lidos para acelerar a consulta, mas exigir rede para gravar. Descartada porque o problema não é lentidão de leitura, é impossibilidade de escrita. O comerciante precisa registrar a movimentação offline, não apenas consultar.

**Microsserviços.**
Descartada sem hesitação: o sistema tem um único domínio coeso e uma equipe de três pessoas. Separar em serviços independentes traria complexidade de rede, implantação e observabilidade sem nenhum benefício correspondente.

### 1.5 O custo que assumimos

Nenhuma arquitetura é de graça. As contrapartidas desta:

| Custo                                                                 | Por que aceitamos                                                                           |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Mais arquivos e mais indireção que escrever tudo junto                | É o preço de poder testar a regra isolada                                                   |
| A validação existe no aplicativo e no servidor                        | No aplicativo responde rápido; no servidor é a garantia real quando dois aparelhos divergem |
| A sincronização exige controle de idempotência e de instante de corte | Consequência inevitável de aceitar escrita offline                                          |
| Dois bancos para manter em sincronia estrutural                       | O mesmo modelo relacional nos dois lados reduz o problema a manter um esquema espelhado     |

---

## 2. Visão geral

O StockEasy é uma aplicação móvel com retaguarda própria, organizada em três camadas lógicas replicadas nos dois lados da fronteira de rede. O aplicativo mantém uma base local completa e opera de forma autônoma; o servidor é a fonte consolidada e o ponto de convergência entre dispositivos.

```
┌─────────────────────────────────────────────────┐
│  DISPOSITIVO MÓVEL — React Native / Expo        │
│                                                 │
│  Apresentação    telas, navegação, componentes  │
│        ↓                                        │
│  Negócio         serviços, validações, regras   │
│        ↓                                        │
│  Persistência    repositórios, SQLite, fila     │
└──────────────────────┬──────────────────────────┘
                       │  HTTPS / JSON
                       │  (assíncrono, tolerante a falha)
┌──────────────────────┴──────────────────────────┐
│  RETAGUARDA — Spring Boot / Java                │
│                                                 │
│  Apresentação    controladores REST             │
│        ↓                                        │
│  Negócio         serviços, transações, regras   │
│        ↓                                        │
│  Persistência    DAO com JDBC                   │
└──────────────────────┬──────────────────────────┘
                       │
              ┌────────┴────────┐
              │   PostgreSQL    │
              └─────────────────┘

        Serviço externo: Open Food Facts
        Recursos nativos: câmera, notificações
```

A separação em camadas atende ao requisito R12 e reproduz o princípio arquitetural tratado na disciplina. A regra de negócio reside na camada de negócio, nunca na tela nem no acesso a dados.

---

## 3. Onde cada regra é aplicada

Validações como RN06, que impede saída superior ao estoque disponível, existem no aplicativo e no servidor. Não é redundância acidental, mas também não é a lógica inteira duplicada.

No aplicativo, a validação dá resposta imediata e permite operar sem rede. No servidor, ela não pode simplesmente recusar: dois aparelhos podem registrar saídas do mesmo produto enquanto estão offline e, somadas, exceder o saldo. Quando o lote chega, essas saídas já aconteceram no balcão. O servidor registra as movimentações, recalcula o saldo e, se ele ficar negativo, gera um alerta de divergência para o proprietário corrigir com um lançamento de ajuste (seção 7, DA09).

A divisão é esta:

| Responsabilidade                                   | Aplicativo | Servidor |
| -------------------------------------------------- | ---------- | -------- |
| Orquestrar a operação e a interface                | Sim        | Não      |
| Validar a regra no momento da ação                 | Sim        | Não      |
| Recalcular o saldo ao consolidar o lote            | Não        | Sim      |
| Detectar e sinalizar divergência entre aparelhos   | Não        | Sim      |
| Ser a fonte consolidada do dado                    | Não        | Sim      |

A validação no aplicativo impede o erro no momento da ação. O servidor preserva a integridade quando dois aparelhos divergem: não apaga o que aconteceu, mas torna a divergência visível e corrigível. Tratá-las como equivalentes seria erro de projeto, e duplicar toda a orquestração seria desperdício.

---

## 4. Camadas da aplicação móvel

| Camada       | Responsabilidade                                                          | Não faz                                        |
| ------------ | ------------------------------------------------------------------------- | ---------------------------------------------- |
| Apresentação | Telas, navegação, estados de carregamento, vazio e erro, formatação       | Não contém regra de negócio nem acessa o banco |
| Negócio      | Validações, cálculo de situação de estoque, orquestração de sincronização | Não conhece componentes visuais nem SQL        |
| Persistência | Repositórios sobre SQLite, fila de pendências, cliente HTTP               | Não decide o que é válido                      |

Estrutura de diretórios prevista:

```
src/
├── screens/        # telas por domínio
├── components/     # componentes reutilizáveis
├── navigation/     # rotas e navegadores
├── services/       # camada de negócio
├── repositories/   # acesso ao SQLite
├── api/            # cliente HTTP e serviço externo
├── database/       # esquema e migrações locais
├── domain/         # tipos e entidades
├── theme/          # tokens visuais: cores, espaços, fontes
└── utils/          # formatação e validadores
```

Na implementação, `api/` e `utils/` não existem como pastas: o cliente HTTP ficou em `services/apiClient.ts`, junto dos outros serviços, e a formatação e as validações estão em `services/regras.ts`, como funções puras testadas.

---

## 5. Camadas da retaguarda

| Camada       | Componente             | Responsabilidade                                                          |
| ------------ | ---------------------- | ------------------------------------------------------------------------- |
| Apresentação | `@RestController`      | Recebe requisição, valida formato, devolve código de situação adequado    |
| Negócio      | `@Service`             | Aplica regras, controla o limite transacional, autoriza conforme o perfil |
| Persistência | DAO com `JdbcTemplate` | Executa SQL parametrizado e converte resultado em objeto de domínio       |

```
com.stockeasy
├── controller/     # endpoints REST
├── service/        # regras e transações
├── dao/            # interfaces de acesso a dados
│   └── impl/       # implementações JDBC
├── domain/         # entidades
├── dto/            # objetos de transporte
├── config/         # segurança e fonte de dados
└── exception/      # tratamento centralizado de erro
```

O acesso a dados usa JDBC com DAO em vez de mapeamento objeto-relacional. A escolha é deliberada: é o mecanismo estudado na ADS1253, mantém o SQL visível e sob controle da equipe, e permite demonstrar na arguição o controle transacional explícito, conteúdo da própria ADS1253, que trata JDBC, DAO e transações.

Consultas são sempre parametrizadas. Concatenação de valor em SQL fica vedada, tanto por segurança quanto por reaproveitamento de plano de execução.

---

## 5.1 Escopo da retaguarda: serviço de sincronização, não API de CRUD

A retaguarda **não** expõe um conjunto de endpoints de manutenção por entidade. Ela expõe autenticação e sincronização. São quatro endpoints:

| Método | Endpoint          | Função                                                               |
| ------ | ----------------- | -------------------------------------------------------------------- |
| POST   | `/auth/registrar` | Cria loja e usuário proprietário                                     |
| POST   | `/auth/login`     | Autentica e devolve token                                            |
| POST   | `/sync/enviar`    | Recebe o lote de alterações pendentes do aparelho                    |
| GET    | `/sync/baixar`    | Devolve o que mudou no servidor desde o último instante sincronizado |

### Por que não CRUD REST

O primeiro desenho desta arquitetura previa endpoints de manutenção para cada entidade. Revisando, a escolha não combinava com o problema, por três razões.

**A aplicação nunca chama o servidor para operar.** Ela grava no SQLite e segue. Um endpoint de criação de produto não teria quem o chamasse no momento da ação, porque a ação precisa concluir sem rede. O servidor só entra depois, na consolidação.

**Duplicaria a lógica inteira.** Cada regra teria implementação no aplicativo e no servidor, com o dobro de manutenção e o dobro de chance de divergir. Com sincronização, o aplicativo aplica as regras ao operar e o servidor as revalida ao consolidar o lote — a duplicação fica restrita à validação, não à orquestração.

**Não caberia no ciclo.** O Ciclo 3 tem duas semanas para retaguarda, sincronização, serviço externo e recurso nativo. Uma API de manutenção completa sobre sete entidades consome esse tempo sozinha.

### Por que isso continua exercitando o conteúdo da disciplina

A redução de escopo não enfraquece o lado técnico. Ao contrário: concentra no ponto mais interessante.

O endpoint de sincronização recebe um lote com várias movimentações e precisa processá-lo **em uma transação**: ou o lote inteiro é gravado, ou nada é, e o aparelho reenvia depois, sem risco de duplicar graças ao identificador universal. Dentro da transação, o servidor bloqueia a linha de cada produto, aplica as movimentações em ordem, recalcula o saldo e, quando saídas de aparelhos diferentes somadas passam do estoque, registra a divergência em vez de recusar uma venda que já aconteceu. É processamento transacional de lote com bloqueio, recálculo e tratamento de concorrência — exatamente transações, isolamento e concorrência.

Um CRUD REST, em comparação, teria uma escrita por requisição e quase nenhuma transação interessante para explicar na arguição.

A camada DAO com JDBC permanece: é ela que persiste o lote. O que desaparece é a camada de controladores repetitivos, que não acrescentava nada ao aprendizado.

### Efeito no cronograma

| Abordagem                  | Estimativa para o Ciclo 3 | Cabe nas duas semanas                                    |
| -------------------------- | ------------------------- | -------------------------------------------------------- |
| API de manutenção completa | 3 semanas                 | Não                                                      |
| Serviço de sincronização   | 1 semana                  | Sim, com folga para o serviço externo e o recurso nativo |

---

## 6. Transação da movimentação de estoque

É a operação mais sensível do sistema. Atualizar o saldo e gravar o histórico são duas escritas que precisam ser indivisíveis: se a primeira ocorrer e a segunda falhar, o saldo passa a divergir do histórico e a auditoria exigida por RN05 se perde.

Sequência dentro de uma única transação:

1. Bloqueia a linha do produto para leitura consistente do saldo.
2. Valida RN06 — se for saída, a quantidade não pode exceder o saldo.
3. Calcula o saldo resultante.
4. Atualiza o saldo do produto.
5. Grava a movimentação com o saldo resultante.
6. Aplica RN07 — reclassifica a situação e cria ou baixa o alerta.
7. Confirma a transação.

Qualquer falha entre os passos desfaz tudo. O bloqueio da linha no passo 1 é o que impede que duas movimentações simultâneas leiam o mesmo saldo e produzam resultado incorreto.

No aparelho, o passo 2 bloqueia a saída, como manda a RN06. Na consolidação de um lote no servidor, o passo 2 não recusa: se o saldo ficar negativo, o passo 6 gera o alerta de divergência descrito na seção 7.

Este é o cenário de transações, isolamento e concorrência tratado na disciplina, e é o principal argumento técnico da escolha de retaguarda própria.

---

## 7. Sincronização entre dispositivo e servidor

A base local não é cache: é uma réplica funcional com o mesmo modelo relacional. O aplicativo lê e escreve sempre localmente, e a sincronização acontece em segundo plano.

**Escrita.** Toda operação grava no SQLite e entra numa fila de pendências. Com conexão, a fila é enviada em ordem cronológica. Sem conexão, permanece enfileirada e a interface sinaliza a situação.

**Leitura.** Ao abrir o aplicativo e ao sincronizar manualmente, o servidor é consultado pelas alterações posteriores ao último instante sincronizado. Esse instante é o do servidor, devolvido na sincronização anterior, e não o relógio do aparelho.

**Conflito.** Produtos, fornecedores e categorias resolvem pela alteração mais recente segundo a hora em que o servidor a recebeu. O relógio do aparelho não decide: um celular com a hora errada poderia sobrescrever dados mais novos. Movimentações não conflitam: são imutáveis por RN05, apenas acrescentadas.

**Saldo.** O servidor recalcula o saldo de cada produto, e o saldo resultante de cada movimentação, na ordem em que as movimentações foram consolidadas. Ao baixar, o aparelho substitui os valores locais pelos do servidor; o saldo calculado no aparelho vale até a próxima sincronização.

**Divergência de estoque.** Se saídas de aparelhos diferentes, somadas, passarem do estoque, o servidor aceita as movimentações, porque elas já aconteceram, e gera um alerta de divergência para o proprietário. A correção é um lançamento de ajuste (DA04), nunca a edição ou a exclusão da venda. Consequência para o Ciclo 3: a restrição `estoque_atual >= 0`, hoje presente nos dois bancos, e o bloqueio da RN06 na função do servidor dão lugar a esse alerta quando o saldo vem da consolidação. No aparelho, a RN06 continua bloqueando a saída no momento da ação.

**Idempotência.** Cada registro criado no dispositivo recebe um identificador universal gerado localmente. O servidor usa esse identificador para reconhecer reenvio, o que evita duplicação quando a resposta se perde após a gravação. Sem isso, uma falha de rede no momento errado duplicaria a movimentação.

---

## 8. Justificativa da pilha tecnológica

### 8.1 Aplicação móvel — React Native com Expo

Admitida explicitamente pela Seção 4 do documento norteador.

| Critério              | Avaliação                                                                            |
| --------------------- | ------------------------------------------------------------------------------------ |
| Curva de aprendizado  | A equipe já domina JavaScript e TypeScript; não há custo de nova linguagem           |
| Velocidade de entrega | Recarga imediata e teste no aparelho pessoal sem cabo, relevante no prazo disponível |
| Recursos nativos      | `expo-camera` e `expo-notifications` cobrem R8 sem escrever código nativo            |
| Persistência local    | `expo-sqlite` mantém o mesmo modelo relacional do servidor                           |
| Distribuição          | O Gradle gera o pacote Android exigido por R14 na própria máquina, assinado pelo plugin do projeto; o EAS Build fica como alternativa |

**Alternativas descartadas**

_Android nativo com Kotlin._ Melhor desempenho e acesso direto à plataforma, mas exigiria que a equipe aprendesse Kotlin e Jetpack Compose simultaneamente ao Java da disciplina. O ganho não compensa o risco de prazo.

_Flutter._ Tecnicamente adequado e com bom ferramental, mas exigiria aprender Dart. Sem vantagem decisiva sobre React Native para este domínio.

### 8.2 Retaguarda — Spring Boot com Java

| Critério                   | Avaliação                                                                 |
| -------------------------- | ------------------------------------------------------------------------- |
| Alinhamento com a ADS1253  | Exercita diretamente POO, JDBC, DAO e transações                          |
| Controle transacional      | `@Transactional` com isolamento explícito, essencial na seção 6           |
| Preparação para a arguição | Permite explicar o fluxo de dados e o tratamento de exceção linha a linha |
| Autorização por perfil     | Spring Security aplica RN01 na camada de serviço, não apenas na tela      |

**Alternativas descartadas**

_Firebase ou Supabase._ Também admitidas pelo norteador e substancialmente mais rápidas de colocar em pé. Descartadas porque a persistência ficaria delegada a um serviço gerenciado, sem código de acesso a dados próprio. Isso removeria justamente o que a disciplina avalia — JDBC, DAO, transações — e enfraqueceria a arguição individual, em que se espera explicar o fluxo de dados até o banco.

_Node.js._ Permitiria uma única linguagem no projeto. Descartada pelo mesmo motivo: não exercita o conteúdo da disciplina.

**Versões:** Java 21, de suporte longo e o mesmo usado para gerar o aplicativo Android, e Spring Boot 3.5, a linha estável mais usada, com as bibliotecas de segurança, migração e acesso a dados testadas com ela há mais de um ano. A linha 4.x, mais nova, foi considerada e deixada de lado por ser recente demais para um ciclo de duas semanas. Ficam fixadas no arquivo de build da retaguarda.

Registra-se que o documento norteador não impõe Java. A Seção 4 admite Spring Boot, Node.js, FastAPI ou plataforma gerenciada, desde que a escolha seja justificada. A opção por Java é decisão da equipe, motivada pela aderência ao conteúdo avaliado e pelo ganho na arguição — não uma obrigação normativa.

### 8.3 Banco de dados

**PostgreSQL** no servidor: restrições de verificação, gatilhos e integridade referencial permitem que parte das regras seja garantida no próprio banco, e não apenas na aplicação. Também é o banco usado nas aulas.

**SQLite** no dispositivo: embarcado, sem servidor, com o mesmo modelo relacional. Mantém a linguagem de consulta consistente entre os dois lados.

**Migrações com Flyway** no servidor: o esquema evolui por scripts numerados (V1, V2...), aplicados automaticamente quando a retaguarda sobe; o próprio banco registra quais já rodaram. O `banco/01-esquema.sql` vira a V1. Continua sendo SQL escrito pela equipe, sobre JDBC. Evita que alguém esqueça de rodar um script à mão e que o banco de desenvolvimento e o da hospedagem fiquem diferentes.

### 8.4 Serviço externo — Open Food Facts

Requisito R7 pede pelo menos um serviço externo pertinente ao domínio.

Escolhido por três razões: base colaborativa com ampla cobertura de produtos de mercearia comercializados no Brasil, consulta por código de barras sem necessidade de chave de acesso, e pertinência direta ao domínio — reduz o tempo de cadastro ao preencher nome e categoria a partir da leitura.

Tratamento de indisponibilidade: tempo limite de cinco segundos e retorno ao cadastro manual sem interromper o fluxo, conforme RF42 e RNF08. A alternativa avaliada, a API Cosmos, foi descartada por exigir chave com cota restrita.

### 8.5 Recursos nativos

| Recurso             | Uso                                       | Por que agrega                                               |
| ------------------- | ----------------------------------------- | ------------------------------------------------------------ |
| Câmera              | Leitura de código de barras               | Elimina digitação de 13 dígitos durante o atendimento        |
| Notificações locais | Alerta de estoque crítico e de vencimento | Entrega o aviso sem depender de o usuário abrir o aplicativo |

Ambos respondem a necessidades das personas, não a demonstração técnica isolada.

---

## 9. Segurança

| Aspecto        | Decisão                                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Senha no servidor | Armazenada apenas como resumo criptográfico com BCrypt e fator de custo 10                                             |
| Senha no aparelho | Guardada só como resumo criptográfico com sal (SHA-256 com sal aleatório por usuário, `app/src/database/cripto.ts`), para permitir o login sem rede. A migração 2 do banco do aparelho converteu as senhas que estavam em texto |
| Sessão         | Token JWT com validade limitada, transmitido no cabeçalho de autorização                                                  |
| Token no aparelho | No armazenamento seguro do sistema (`expo-secure-store`), nunca no SQLite                                              |
| Sessão sem rede | O aplicativo funciona com a sessão local; o token só é exigido para sincronizar. Se tiver expirado, o aplicativo pede a senha de novo na sincronização seguinte |
| Autorização    | Verificada na camada de serviço; RN01 filtra campos financeiros antes da resposta                                         |
| Transporte     | HTTPS obrigatório                                                                                                         |
| Injeção de SQL | Consultas exclusivamente parametrizadas                                                                                   |
| Credenciais    | Lidas de variáveis de ambiente; `.env` fora do controle de versão. Modelo em `api/.env.example`; sem `JWT_SECRET` no ambiente, a retaguarda não sobe |

Ponto de atenção que a equipe assume explicitamente: a API de retaguarda precisa exigir autenticação em todos os endpoints de dados. Um endpoint de produtos ou movimentações exposto sem verificação de token permitiria leitura e escrita por qualquer cliente. A configuração de segurança será revisada como critério de aceite do Ciclo 3, quando a retaguarda entrar em operação.

---

## 10. Tratamento de erros e estados

Requisitos R10, RF38 e RNF02.

| Situação                     | Comportamento                                                         |
| ---------------------------- | --------------------------------------------------------------------- |
| Sem conectividade            | Indicador visível no cabeçalho; operações seguem enfileiradas         |
| Falha na sincronização       | Registro permanece pendente, com nova tentativa e recuo progressivo   |
| Serviço externo indisponível | Tempo limite de cinco segundos e retorno ao cadastro manual           |
| Entrada inválida             | Mensagem junto ao campo, descrevendo a correção esperada              |
| Violação de regra de negócio | Mensagem explicando a regra, como no bloqueio de saída por RN06       |
| Lista vazia                  | Estado vazio com orientação da próxima ação, não tela em branco       |
| Carregamento                 | Estrutura de carregamento nas listagens; indicador nos botões de ação |
| Falha inesperada             | Mensagem genérica ao usuário; detalhe apenas no registro de log       |

Mensagem de autenticação inválida é sempre genérica, para não revelar se um e-mail existe na base.

---

## 11. Ambientes

| Ambiente        | Aplicativo                    | Retaguarda                     | Banco                         |
| --------------- | ----------------------------- | ------------------------------ | ----------------------------- |
| Desenvolvimento | Build de desenvolvimento do próprio aplicativo | Local na porta 8080 | PostgreSQL instalado na máquina, sem contêiner |
| Homologação     | Build de desenvolvimento      | Render, plano gratuito         | Neon, PostgreSQL gerenciado, plano gratuito |
| Demonstração    | Pacote APK instalado          | Homologação                    | Homologação                   |

O Expo Go das lojas só aceita a versão mais recente do SDK e deixa de servir a cada versão nova do Expo; a build de desenvolvimento não depende disso. O PostgreSQL vai direto na máquina porque um contêiner, somado ao emulador, pesa demais em computador de 8 GB.

A hospedagem segue a liberdade que o documento norteador dá e o critério de custo que ele pede: Render e Neon têm plano gratuito sem cartão, o Neon entrega o mesmo PostgreSQL dos scripts de `banco/`, e o Render constrói o projeto Java direto do repositório, pelo `Dockerfile` de `api/`, porque não tem Java nativo. O plano gratuito do Render suspende o serviço após quinze minutos sem uso e leva cerca de um minuto para reativar: a retaguarda deve ser acordada antes da demonstração. Como reserva, a retaguarda roda na máquina de desenvolvimento e o emulador a alcança pelo redirecionamento de porta do `adb`. Essa reserva exige a build de desenvolvimento, com `EXPO_PUBLIC_API_URL` apontando para a máquina: o APK de release só aceita HTTPS.

Na N1, o aplicativo operava apenas com a base local. No Ciclo 3 a retaguarda entrou em homologação, em `https://projeto-integrador-2026-2.onrender.com`, e o aplicativo passou a sincronizar com ela; sem rede, continua operando com a base local.

---

## 12. Rastreabilidade entre requisitos e arquitetura

| Req | Onde é atendido na arquitetura                                                 |
| --- | ------------------------------------------------------------------------------ |
| R1  | Camada de apresentação com navegador de pilha e de abas                        |
| R2  | Spring Security com JWT; RN01 aplicada na camada de serviço                    |
| R3  | DAO e serviços de produto, fornecedor e categoria                              |
| R4  | Camada de negócio nos dois lados; restrições e gatilho no PostgreSQL           |
| R5  | SQLite com repositórios locais e fila de pendências                            |
| R6  | API REST sobre PostgreSQL com sincronização idempotente                        |
| R7  | Cliente do serviço externo isolado em `api/`, com tempo limite e alternativa   |
| R8  | `expo-camera` e `expo-notifications`                                           |
| R9  | Consultas de agregação no DAO, expostas por endpoints de resumo                |
| R10 | Tratador centralizado de exceção na retaguarda; estados definidos na interface |
| R11 | Sistema de design do protótipo, descrito no memorial correspondente            |
| R12 | Separação em camadas descrita nas seções 3 e 4                                 |
| R13 | Ramo principal com ramos de funcionalidade e incorporação revisada             |
| R14 | Build de release local com Gradle e assinatura reaplicada pelo plugin `assinatura-release` |

---

## 13. Decisões arquiteturais registradas

Formato resumido de registro de decisão. Cada entrada indica a decisão, o motivo e o custo assumido.

**DA01 — Retaguarda própria em vez de plataforma gerenciada.**
Motivo: exercitar JDBC, DAO e transações, conteúdo avaliado na disciplina e na arguição individual.
Custo: mais trabalho de implementação e necessidade de hospedar o serviço.

**DA02 — JDBC com DAO em vez de mapeamento objeto-relacional.**
Motivo: SQL explícito e sob controle da equipe; aderência direta ao conteúdo.
Custo: mais código repetitivo de conversão de resultado.

**DA03 — Base local como réplica funcional, não cache.**
Motivo: o requisito é operar offline, não apenas acelerar leitura.
Custo: exige lógica de sincronização e resolução de conflito.

**DA04 — Movimentações imutáveis; correção por lançamento de ajuste.**
Motivo: preserva a trilha de auditoria exigida por RN05 e elimina conflito na sincronização.
Custo: o usuário não pode simplesmente editar um lançamento errado.

**DA05 — Desativação em vez de exclusão física.**
Motivo: excluir produto invalidaria o histórico associado.
Custo: as consultas precisam filtrar registros inativos consistentemente.

**DA06 — Saldo resultante gravado na movimentação.**
Motivo: permite auditar o histórico sem recalcular a sequência completa.
Custo: desnormalização deliberada, detalhada no documento de modelagem.

**DA07 — Identificador universal gerado no dispositivo.**
Motivo: garante idempotência no reenvio após falha de rede.
Custo: chave técnica adicional em cada tabela sincronizada.

**DA08 — Retaguarda como serviço de sincronização, não como API de manutenção.**
Motivo: a aplicação é offline-first e nunca chama o servidor no momento da ação. Um CRUD REST duplicaria a orquestração inteira, não caberia no Ciclo 3 e teria pouca transação relevante para defender. O endpoint de sincronização processa lote em transação única, que é o cenário de interesse da disciplina.
Custo: a sincronização exige controle de idempotência e de instante de corte, mais complexo que um endpoint de inclusão simples.
Revisão: decisão tomada na revisão de 29/09/2026, substituindo o desenho anterior de API de manutenção por entidade.

As quatro decisões seguintes foram registradas na revisão de 14/10/2026, antes do Ciclo 3, para fechar pontos da sincronização que causariam erro na implementação.

**DA09 — Divergência de estoque registrada, não recusada.**
Motivo: uma venda feita sem rede já aconteceu. Recusar o lote travaria a sincronização daquele aparelho e deixaria saldos diferentes sem saída.
Custo: o saldo consolidado pode ficar negativo até o ajuste. No servidor, a restrição `estoque_atual >= 0` saiu na migração `V2`; no aparelho ela continua, porque a RN06 vale ali, e o saldo negativo que vem do servidor fica 0 com um aviso de divergência no Painel.

**DA10 — Relógio do servidor define ordem e corte; o servidor recalcula o saldo.**
Motivo: relógio de aparelho erra, e dois aparelhos sem rede calculam saldos diferentes para o mesmo produto.
Custo: o saldo mostrado no aparelho é provisório até a sincronização.

**DA11 — Credencial no aparelho só como resumo; token em armazenamento seguro.**
Motivo: o banco do aparelho pode ser copiado, e o login sem rede não pode depender do servidor.
Custo: a renovação do token só acontece na sincronização.

**DA12 — Migrações com Flyway; Java 21 e Spring Boot 3.5.**
Motivo: banco igual em todos os ambientes, sem script aplicado à mão, e versões com suporte vigente e bibliotecas já testadas entre si (a 4.x era recente demais para o prazo do Ciclo 3).
Custo: uma dependência a mais na retaguarda.

---

## 14. Diagramas e artefatos complementares

Modelagem de dados, diagrama entidade-relacionamento, scripts e consultas: [`02-modelagem-de-dados.md`](02-modelagem-de-dados.md).
Requisitos e regras de negócio: [`01-documento-de-projeto.md`](01-documento-de-projeto.md).
Decisões de interface: [`04-prototipo.md`](04-prototipo.md).

---

## Controle de versões

| Versão | Data       | Alterações                          | Responsável      |
| ------ | ---------- | ----------------------------------- | ---------------- |
| 1.0    | 28/09/2026 | Versão inicial para a entrega da N1 | Equipe StockEasy |
| 1.1    | 14/10/2026 | Regras de sincronização e de credencial no aparelho (seções 3, 5.1, 6, 7, 9; DA09 a DA11); versões da retaguarda e Flyway (8.2, 8.3; DA12); ambientes (11); fonte da justificativa de JDBC corrigida (5); testes de serviço e repositório (1.2); geração do APK pelo Gradle local, não pelo EAS (8.1, 12) | Equipe StockEasy |
| 1.2    | 02/11/2026 | Contagem dos testes de banco corrigida: 28 (serviços, repositórios e migrações), não 23 (1.2) | Equipe StockEasy |
| 1.3    | 03/11/2026 | Spring Boot 3.5 no lugar do 4.1 (8.2, DA12); hospedagem de homologação definida: Render e Neon, com reserva local (11) | Equipe StockEasy |
| 1.4    | 05/11/2026 | Situação depois do Ciclo 3: senha no aparelho como resumo e modelo de `.env` (9), retaguarda publicada pelo `Dockerfile` e reserva local pela build de desenvolvimento (11), restrição de saldo no servidor e no aparelho (DA09) | Equipe StockEasy |
