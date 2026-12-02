// Tokens visuais. Cores, letras, cantos e espaços seguem
// docs/07-identidade-visual.md; valor que não está lá não entra aqui.

export const cores = {
  // Azuis: cada tom tem uma função fixa.
  azulNoite: "#002242", // resumo em destaque, seletor, aba ativa, filtro escolhido
  azulProfundo: "#144774", // botão principal, botão flutuante, links
  azulAco: "#336FA5", // aviso de informação, situação Excesso
  azulMedio: "#4E8BB8", // contorno de foco
  azulBruma: "#9ECAE3", // legenda sobre Azul-noite
  azulClaro: "#ADD8E6", // destaque sobre Azul-noite

  // Neutros. O card é sempre mais claro que o fundo.
  fundo: "#D3DEE9",
  whiteLilac: "#F7F9FB", // cards, campos, barra de abas, texto sobre escuro
  borda: "#D3DEE9", // divisória dentro do card: a mesma cor do fundo
  // 3,3:1 sobre o White Lilac: campo precisa de 3:1 para ser percebido
  // como campo (WCAG 1.4.11)
  bordaCampo: "#7D8AA3",
  texto: "#111A2E", // Preto suave
  textoSuave: "#4A5670",

  // Situação do estoque. Estes quatro são para desenho (barrinha, aro,
  // barra lateral): como texto, crítico e ok não passam sobre o fundo.
  critico: "#CF3A3A",
  baixo: "#9F6500",
  ok: "#12804F",
  excesso: "#336FA5",
  // Para escrever em cor: passam no card e no fundo.
  textoBaixo: "#7A4D00",
  entrada: "#0D6B41",
  saida: "#A12A2A", // também erro e ações de perigo

  // Cores do logo: fixas, não seguem a paleta da interface.
  marcaAzul: "#2450D6", // metade de cima do ícone
  marcaNoite: "#0E1E4A", // metade de baixo do ícone
  marcaTraco: "#0C3560", // linha em S ao fundo do resumo em destaque

  // Preto suave a 60%: véu sobre a câmera, fora da moldura do leitor de código
  veu: "rgba(17, 26, 46, 0.6)",
} as const;

export const espaco = {
  xs: 4,
  sm: 8,
  md: 14, // margem lateral da tela
  lg: 20,
  xl: 28,
} as const;

// Títulos e números usam a Sora, a letra do logo; o resto usa a fonte do
// sistema. Os nomes são os registrados no App.tsx. Cada arquivo tem um
// peso só, então estilo com estas famílias não leva fontWeight.
export const familia = {
  titulo: "Sora_700Bold",
  numero: "Sora_600SemiBold",
} as const;

export const fonte = {
  destaque: 30,
  titulo: 26,
  tituloVoltar: 18,
  kpi: 26,
  quantidade: 20,
  botao: 16,
  secao: 15,
  corpo: 15,
  rotulo: 13,
  legenda: 13,
  badge: 11,
  aba: 11,
} as const;

export const raio = {
  pequeno: 12, // filtros, base da aba ativa, peças pequenas
  padrao: 16, // cards, campos, botões, avisos
  grande: 22, // resumo em destaque
} as const;

// Área mínima tocável: a diretriz do Android pede 48dp, e o polegar do
// comerciante agradece.
export const ALVO_TOQUE = 48;

// Em tela grande o conteúdo não passa desta largura e fica centralizado.
export const LARGURA_MAXIMA = 480;

// `desenho` colore barrinha e barra lateral; `texto` colore a palavra.
export const CORES_SITUACAO = {
  CRITICO: { desenho: cores.critico, texto: cores.saida },
  BAIXO: { desenho: cores.baixo, texto: cores.textoBaixo },
  NORMAL: { desenho: cores.ok, texto: cores.textoSuave },
  EXCESSO: { desenho: cores.excesso, texto: cores.textoSuave },
} as const;
