# Lista de Conformidade Técnica — StockEasy

**Projeto Integrador · ADS 2026/2 · PUC Goiás**
**Equipe:** StockEasy · **Entrega:** N2 — 07 a 11/12/2026
**Versão:** 1.0 — 01/12/2026

Instrumento do Apêndice C do documento norteador, preenchido em 01/12/2026 sobre o commit `89143e1` do ramo `feat/testes-e-relatorio-final`. Os casos `CT-nn` são os do [`08-testes.md`](08-testes.md).

Na coluna "Atendido", `Sim` quer dizer conferido no aplicativo ou no repositório; `Parcial` traz, na última coluna, o que está feito e o que falta.

| Nº | Requisito | Atendido | Onde é verificável |
| --- | --- | --- | --- |
| R1 | Mínimo de 6 telas funcionais com navegação estruturada | Sim | 11 telas em `app/src/screens/`; cinco abas e duas pilhas em `app/src/navigation/Navegacao.tsx`; caso CT-07; capturas em `docs/telas/` |
| R2 | Autenticação com 2 perfis de permissão distintos | Sim | Entrar, criar conta e sair em `app/src/services/authService.ts`; perfis Proprietário e Operador, com a regra RN01 em `app/src/services/regras.ts`; casos CT-01 a CT-06, CT-08 a CT-11 e CT-53 |
| R3 | Manutenção completa de dados sobre 2 entidades | Sim | Produto (cadastrar, consultar, editar e desativar): `app/src/services/produtoService.ts`, casos CT-12, CT-13, CT-22 a CT-24 e CT-51. Fornecedor (cadastrar, editar e excluir): `app/src/services/cadastroService.ts`, casos CT-25 a CT-27 |
| R4 | Mínimo de 3 regras de negócio não triviais | Sim | Cinco regras em `app/src/services/`, com 88 testes em `app/tests/regras.test.mjs`: RN01, o Operador não vê custo, margem nem valor do estoque (CT-08 a CT-11); RN06, saída maior que o saldo é bloqueada (CT-30); RN07, alerta de estoque mínimo (CT-31 e CT-33); RN12, desativar em vez de apagar (CT-24 e CT-27); RN13, fornecedor com produto vinculado não é excluído (CT-26) |
| R5 | Persistência local com tratamento de ausência de conectividade | Sim | Banco SQLite no aparelho: `app/src/database/` e `app/src/repositories/`. Sem internet o aplicativo segue funcionando e avisa (`app/src/services/rede.ts`): casos CT-40, CT-43, CT-45 e CT-55 |
| R6 | Persistência remota com sincronização de dados | Sim | Retaguarda em `api/` (Spring Boot e PostgreSQL), publicada em homologação; sincronização em `app/src/services/sincronizacaoService.ts`, com 18 testes em `app/tests/sincronizacao.test.mjs`; casos CT-01, CT-41, CT-42 e CT-54. Limitação declarada no [`app/README`](../app/README.md): recuperar os dados da loja num celular recém-instalado não é automático |
| R7 | Consumo de serviço ou interface de programação externa | Sim | Open Food Facts, pelo código de barras, no cadastro de produto: `app/src/services/produtoExternoService.ts`, com 8 testes em `app/tests/produto-externo.test.mjs`; casos CT-16 e CT-17 |
| R8 | Uso de recurso nativo do dispositivo | Sim | Notificações do Android (`app/src/services/notificacoesService.ts`): caso CT-35. Câmera para ler código de barras (`app/src/components/LeitorCodigo.tsx`): caso CT-18, em que o leitor abre e pede a permissão. A leitura de um código de verdade (CT-19) e o resumo das 9h (CT-36) não foram executados no emulador |
| R9 | Listagens com filtro ou busca e visão consolidada de dados | Sim | Busca e filtros por situação em `app/src/screens/ProdutosScreen.tsx`: casos CT-20 e CT-21. Painel em `app/src/screens/PainelScreen.tsx`: caso CT-37. Relatórios por período em `app/src/screens/RelatoriosScreen.tsx`: casos CT-39 e CT-52; o CT-38 passou em parte, sem produto parado para listar no baixo giro |
| R10 | Tratamento de erros e indicação de estados de interface | Sim | Aviso de erro, lista vazia com explicação, carregamento e erro de tela em `app/src/components/base.tsx`; casos CT-13, CT-17, CT-45, CT-51, CT-54 e CT-55; o CT-44 passou em parte, sem conseguir observar o indicador de carregamento |
| R11 | Usabilidade e acessibilidade conforme diretrizes da plataforma | Parcial | Feito: nome para o leitor de tela e área de toque de 48 dp conferidos nas 11 telas (CT-47, com um ponto justificado); textos inteiros com a fonte do aparelho no máximo (CT-46, corrigido e retestado); contraste e medidas no [`07-identidade-visual.md`](07-identidade-visual.md). Falta: o teste com o leitor de tela ligado e as sessões de usabilidade com usuários (seções 5 e 6 do `08-testes.md`) |
| R12 | Organização do código em camadas, sem credenciais versionadas | Sim | Telas, serviços e repositórios em `app/src/`, como o [`03-arquitetura.md`](03-arquitetura.md) descreve: caso CT-48, corrigido e retestado. Nenhuma credencial versionada: o `.gitignore` cobre `.env`, chaves e arquivos de assinatura; os segredos da retaguarda ficam nas variáveis da hospedagem (`api/README.md`); as contas do `README.md` são de exemplo |
| R13 | Repositório Git com histórico distribuído e README | Parcial | Feito: `README.md` na raiz e em `app/`, `api/` e `banco/`; 76 commits no ramo principal, em cinco semanas, com mensagens descritivas; integração por pull request, 4 com merge, os 2 de 10/11 com revisão. Falta: o histórico distribuído. Em 01/12/2026, `git shortlog -sn origin/main` mostra todos os commits de um integrante só (CT-49) |
| R14 | Pacote instalável gerado e testado em dispositivo físico | Parcial | Feito: APK de release assinado, gerado como o [`app/README`](../app/README.md) descreve; instalado e aberto no emulador (CT-50); criar conta, cadastrar produto e registrar saída executados no APK da entrega, em 01/12/2026. Falta: o teste em celular físico |

## Como conferir

Qualquer pessoa com o repositório chega ao mesmo resultado em três passos:

```bash
cd app
npm install          # instala as dependências
npm run verificar    # tipos e os 165 testes automatizados
npm run android      # gera e abre o aplicativo no emulador ou no celular Android
```

Para entrar, use as contas de exemplo do [`README`](../README.md): `proprietario@stockeasy.com` e `operador@stockeasy.com`. Cada linha da tabela aponta o arquivo ou o caso de teste em que o requisito pode ser visto.

---

## Controle de versões

| Versão | Data | Alterações | Responsável |
| --- | --- | --- | --- |
| 1.0 | 01/12/2026 | Lista preenchida depois da execução do roteiro de testes e das correções do Ciclo 4 | Equipe StockEasy |
