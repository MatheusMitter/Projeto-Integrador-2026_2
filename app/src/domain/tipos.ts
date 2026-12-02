// Tipos das entidades do domínio.

export type TipoPerfil = "PROPRIETARIO" | "OPERADOR";

export interface Usuario {
  id: number;
  lojaId: number;
  nome: string;
  email: string;
  tipoPerfil: TipoPerfil;
  ativo: boolean;
}

export interface Categoria {
  id: number;
  lojaId: number;
  nome: string;
  ativo: boolean;
}

export interface Fornecedor {
  id: number;
  lojaId: number;
  nome: string;
  telefone: string | null;
  email: string | null;
  ativo: boolean;
}

export interface Produto {
  id: number;
  lojaId: number;
  nome: string;
  codigoBarras: string | null;
  categoriaId: number;
  fornecedorId: number | null;
  precoCusto: number;
  precoVenda: number;
  estoqueAtual: number;
  estoqueMinimo: number;
  dataValidade: string | null;
  ativo: boolean;
  // vêm de junção, para a listagem não precisar de várias consultas
  categoriaNome?: string;
  fornecedorNome?: string | null;
}

/**
 * Produto como a camada de negócio entrega à tela. Para o operador o custo
 * vem nulo: a RN01 é aplicada antes de o dado chegar à interface.
 */
export interface ProdutoVisivel extends Omit<Produto, "precoCusto"> {
  precoCusto: number | null;
}

/** Tipos de entrada e de saída, conforme a restrição CHECK do banco. */
export const TIPOS_ENTRADA = [
  "COMPRA",
  "DEVOLUCAO_CLIENTE",
  "AJUSTE_ENTRADA",
] as const;

export const TIPOS_SAIDA = [
  "VENDA",
  "PERDA",
  "VENCIMENTO",
  "DEVOLUCAO_FORNECEDOR",
  "AJUSTE_SAIDA",
] as const;

type TipoEntrada = (typeof TIPOS_ENTRADA)[number];
type TipoSaida = (typeof TIPOS_SAIDA)[number];
export type TipoMovimentacao = TipoEntrada | TipoSaida;

export interface Movimentacao {
  id: number;
  uuid: string;
  produtoId: number;
  usuarioId: number;
  tipo: TipoMovimentacao;
  quantidade: number;
  saldoApos: number;
  dataHora: string;
  observacoes: string | null;
  produtoNome?: string;
  usuarioNome?: string;
}

/** Situação do estoque em relação ao mínimo — regra RN07. */
export type SituacaoEstoque = "CRITICO" | "BAIXO" | "NORMAL" | "EXCESSO";

export interface ResumoEstoque {
  totalProdutos: number;
  // nulo para o operador (RN01)
  valorTotalEstoque: number | null;
  produtosCriticos: number;
  produtosVencendo: number;
}

/** Rótulos para exibição. Ficam aqui para tela e relatório não divergirem. */
export const ROTULO_TIPO: Record<TipoMovimentacao, string> = {
  COMPRA: "Compra de fornecedor",
  DEVOLUCAO_CLIENTE: "Devolução de cliente",
  AJUSTE_ENTRADA: "Ajuste de inventário",
  VENDA: "Venda",
  PERDA: "Perda",
  VENCIMENTO: "Vencimento",
  DEVOLUCAO_FORNECEDOR: "Devolução a fornecedor",
  AJUSTE_SAIDA: "Ajuste de inventário",
};

export const ROTULO_SITUACAO: Record<SituacaoEstoque, string> = {
  CRITICO: "Estoque crítico",
  BAIXO: "Estoque baixo",
  NORMAL: "Estoque normal",
  EXCESSO: "Estoque em excesso",
};

/** Filtro da lista de produtos: o que os cartões do Início e as notificações pedem. */
export type FiltroProdutos = "TODOS" | "CRITICO" | "BAIXO" | "VENCENDO";

/** Versão curta, para o badge. O leitor de tela lê a versão longa. */
export const ROTULO_SITUACAO_CURTO: Record<SituacaoEstoque, string> = {
  CRITICO: "Crítico",
  BAIXO: "Baixo",
  NORMAL: "OK",
  EXCESSO: "Excesso",
};
