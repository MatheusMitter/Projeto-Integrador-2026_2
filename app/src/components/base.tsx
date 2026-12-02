// Componentes reaproveitados nas telas.

import React from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  type ScrollViewProps,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  ALVO_TOQUE,
  cores,
  CORES_SITUACAO,
  espaco,
  familia,
  fonte,
  raio,
} from "../theme/tema";
import {
  ROTULO_SITUACAO,
  ROTULO_SITUACAO_CURTO,
  type SituacaoEstoque,
} from "../domain/tipos";

export type NomeIcone = React.ComponentProps<typeof Ionicons>["name"];

// ------------------------------------------------------------------ botão

// Os cinco tipos de docs/07: uma ação principal por tela.
type VarianteBotao = "principal" | "comum" | "secundario" | "texto" | "perigo";

interface BotaoProps {
  titulo: string;
  onPress: () => void;
  variante?: VarianteBotao;
  icone?: NomeIcone;
  carregando?: boolean;
  // texto ao lado do indicador enquanto carrega; sem ele, só o indicador
  textoCarregando?: string;
  desabilitado?: boolean;
  estilo?: ViewStyle;
}

const ESTILO_BOTAO: Record<
  VarianteBotao,
  { fundo: string; texto: string; borda: string }
> = {
  principal: {
    fundo: cores.azulProfundo,
    texto: cores.whiteLilac,
    borda: cores.azulProfundo,
  },
  comum: { fundo: cores.texto, texto: cores.whiteLilac, borda: cores.texto },
  secundario: {
    fundo: cores.whiteLilac,
    texto: cores.texto,
    borda: cores.bordaCampo,
  },
  texto: {
    fundo: "transparent",
    texto: cores.azulProfundo,
    borda: "transparent",
  },
  perigo: { fundo: "transparent", texto: cores.saida, borda: cores.saida },
};

export function Botao({
  titulo,
  onPress,
  variante = "comum",
  icone,
  carregando = false,
  textoCarregando,
  desabilitado = false,
  estilo,
}: BotaoProps) {
  const v = ESTILO_BOTAO[variante];
  const inativo = desabilitado || carregando;
  const principal = variante === "principal";

  return (
    <Pressable
      onPress={onPress}
      disabled={inativo}
      accessibilityRole="button"
      accessibilityLabel={carregando && textoCarregando ? textoCarregando : titulo}
      accessibilityState={{ disabled: inativo, busy: carregando }}
      style={({ pressed }) => [
        e.botao,
        principal && e.botaoPrincipal,
        {
          backgroundColor: pressed && principal ? cores.azulNoite : v.fundo,
          borderColor: v.borda,
          opacity: inativo ? 0.5 : pressed && !principal ? 0.8 : 1,
        },
        estilo,
      ]}
    >
      {carregando && textoCarregando ? (
        <View style={e.botaoConteudo}>
          <ActivityIndicator color={v.texto} />
          <Text style={[e.botaoTexto, { color: v.texto }]}>{textoCarregando}</Text>
        </View>
      ) : carregando ? (
        <ActivityIndicator color={v.texto} />
      ) : principal && icone ? (
        // no botão principal o ícone vai num quadrado claro, à direita
        <View style={e.botaoComQuadrado}>
          <Text style={[e.botaoTexto, { color: v.texto }]}>{titulo}</Text>
          <View style={e.botaoQuadrado}>
            <Ionicons name={icone} size={20} color={cores.azulProfundo} />
          </View>
        </View>
      ) : (
        <View style={e.botaoConteudo}>
          {!!icone && <Ionicons name={icone} size={18} color={v.texto} />}
          <Text style={[e.botaoTexto, { color: v.texto }]}>{titulo}</Text>
        </View>
      )}
    </Pressable>
  );
}

// Link de texto, como "Esqueci a senha". Mantém a área tocável mínima.
export function Link({
  titulo,
  onPress,
  alinhamento = "center",
}: {
  titulo: string;
  onPress: () => void;
  alinhamento?: "center" | "flex-end" | "flex-start";
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      style={({ pressed }) => [
        e.link,
        { alignSelf: alinhamento, opacity: pressed ? 0.6 : 1 },
      ]}
    >
      <Text style={e.linkTexto}>{titulo}</Text>
    </Pressable>
  );
}

// --------------------------------------------------- rolagem de formulário

/**
 * Rolagem das telas com campo de texto.
 *
 * O app desenha atrás das barras do sistema (edge-to-edge, obrigatório no
 * Android desde o Expo SDK 54), e por isso o Android não encolhe mais a
 * janela quando o teclado abre. O KeyboardAvoidingView devolve esse espaço:
 * a rolagem diminui, e o campo em foco e o botão logo abaixo dele continuam
 * visíveis.
 */
export function RolagemDeFormulario({
  ref,
  children,
  rodape,
  ...props
}: ScrollViewProps & { ref?: React.Ref<ScrollView>; rodape?: React.ReactNode }) {
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <ScrollView ref={ref} keyboardShouldPersistTaps="handled" {...props}>
        {children}
      </ScrollView>
      {/* botão principal preso no fim (docs/07): fica fora da rolagem, ao
          alcance do polegar, e sobe junto com o teclado */}
      {!!rodape && <View style={e.rodape}>{rodape}</View>}
    </KeyboardAvoidingView>
  );
}

// ------------------------------------------------------------------ campo

interface CampoProps {
  rotulo: string;
  valor: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  obrigatorio?: boolean;
  tipoTeclado?: "default" | "numeric" | "email-address" | "decimal-pad";
  senha?: boolean;
  ajuda?: string;
  erro?: string | null;
  multilinha?: boolean;
  icone?: NomeIcone;
  // a tela pode reagir ao foco (rolar até o botão) e à saída do campo
  // (consultar um serviço com o valor digitado)
  onFocar?: () => void;
  onDesfocar?: () => void;
  // com ação, o ícone vira botão (ex.: abrir a câmera) e precisa de rótulo
  onPressIcone?: () => void;
  rotuloIcone?: string;
}

export function Campo({
  rotulo,
  valor,
  onChangeText,
  placeholder,
  obrigatorio = false,
  tipoTeclado = "default",
  senha = false,
  ajuda,
  erro,
  multilinha = false,
  icone,
  onFocar,
  onDesfocar,
  onPressIcone,
  rotuloIcone,
}: CampoProps) {
  const [focado, setFocado] = React.useState(false);
  // a senha começa oculta; o olho mostra e oculta (US02)
  const [senhaVisivel, setSenhaVisivel] = React.useState(false);

  return (
    <View style={e.campoGrupo}>
      <Text style={e.campoRotulo}>
        {rotulo}
        {obrigatorio ? " *" : ""}
      </Text>
      <View
        style={[
          e.campo,
          focado && e.campoFocado,
          !!erro && e.campoErro,
          multilinha && { minHeight: 88, alignItems: "flex-start" },
        ]}
      >
        <TextInput
          value={valor}
          onChangeText={onChangeText}
          onFocus={() => {
            setFocado(true);
            onFocar?.();
          }}
          onBlur={() => {
            setFocado(false);
            onDesfocar?.();
          }}
          placeholder={placeholder}
          placeholderTextColor={cores.textoSuave}
          keyboardType={tipoTeclado}
          autoCapitalize={
            tipoTeclado === "email-address" || senha ? "none" : "sentences"
          }
          secureTextEntry={senha && !senhaVisivel}
          multiline={multilinha}
          accessibilityLabel={obrigatorio ? `${rotulo}, obrigatório` : rotulo}
          accessibilityHint={erro ?? ajuda}
          style={[
            e.campoTexto,
            multilinha && { textAlignVertical: "top", paddingTop: 12 },
          ]}
        />
        {senha ? (
          <Pressable
            onPress={() => setSenhaVisivel((v) => !v)}
            accessibilityRole="button"
            accessibilityLabel={senhaVisivel ? "Ocultar senha" : "Mostrar senha"}
            style={({ pressed }) => [e.campoBotaoIcone, pressed && { opacity: 0.6 }]}
          >
            <Ionicons
              name={senhaVisivel ? "eye-off-outline" : "eye-outline"}
              size={22}
              color={cores.azulProfundo}
            />
          </Pressable>
        ) : !!icone && onPressIcone ? (
          <Pressable
            onPress={onPressIcone}
            accessibilityRole="button"
            accessibilityLabel={rotuloIcone ?? "Ação do campo"}
            hitSlop={12}
            style={({ pressed }) => [e.campoBotaoIcone, pressed && { opacity: 0.6 }]}
          >
            <Ionicons name={icone} size={22} color={cores.azulProfundo} />
          </Pressable>
        ) : (
          !!icone && (
            <Ionicons
              name={icone}
              size={20}
              color={cores.textoSuave}
              accessibilityElementsHidden
              importantForAccessibility="no"
            />
          )
        )}
      </View>
      {erro ? (
        <Text style={e.campoErroTexto} accessibilityLiveRegion="polite">
          {erro}
        </Text>
      ) : (
        !!ajuda && <Text style={e.campoAjuda}>{ajuda}</Text>
      )}
    </View>
  );
}

export function CampoBusca({
  valor,
  onChangeText,
  placeholder,
  rotuloAcessivel,
  acao,
}: {
  valor: string;
  onChangeText: (t: string) => void;
  placeholder: string;
  rotuloAcessivel: string;
  // botão à direita, como a câmera para ler o código
  acao?: { icone: NomeIcone; rotulo: string; onPress: () => void };
}) {
  return (
    <View style={e.busca}>
      <Ionicons name="search" size={18} color={cores.textoSuave} />
      <TextInput
        value={valor}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={cores.textoSuave}
        accessibilityLabel={rotuloAcessivel}
        style={e.buscaTexto}
      />
      {acao && (
        <Pressable
          onPress={acao.onPress}
          accessibilityRole="button"
          accessibilityLabel={acao.rotulo}
          hitSlop={12}
          style={({ pressed }) => [e.campoBotaoIcone, pressed && { opacity: 0.6 }]}
        >
          <Ionicons name={acao.icone} size={22} color={cores.azulProfundo} />
        </Pressable>
      )}
    </View>
  );
}

// ------------------------------------------------------------------ cartão

export function Cartao({
  children,
  estilo,
}: {
  children: React.ReactNode;
  estilo?: ViewStyle;
}) {
  return <View style={[e.cartao, estilo]}>{children}</View>;
}

export function TituloSecao({ texto }: { texto: string }) {
  return (
    <Text style={e.tituloSecao} accessibilityRole="header">
      {texto}
    </Text>
  );
}

// ------------------------------------------------- seleção: chip e abas

export function Chip({
  rotulo,
  ativo,
  onPress,
  papel = "radio",
  contagem,
}: {
  rotulo: string;
  ativo: boolean;
  onPress: () => void;
  papel?: "radio" | "button";
  // quantidade ao lado do nome, como nos filtros da lista de produtos
  contagem?: number;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={papel}
      accessibilityState={papel === "radio" ? { checked: ativo } : { selected: ativo }}
      accessibilityLabel={contagem === undefined ? rotulo : `${rotulo}, ${contagem}`}
      style={({ pressed }) => [e.chipToque, pressed && { opacity: 0.8 }]}
    >
      <View style={[e.chip, ativo && e.chipAtivo]}>
        <Text style={[e.chipTexto, ativo && e.chipTextoAtivo]}>{rotulo}</Text>
        {contagem !== undefined && (
          <Text style={[e.chipContagem, ativo && e.chipContagemAtiva]}>
            {contagem}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

// Controle segmentado, como Entrada/Saída. O estado ativo tem fundo,
// cor de texto e peso diferentes, não só cor.
export function Segmentado<T extends string>({
  opcoes,
  valor,
  onChange,
}: {
  opcoes: { valor: T; rotulo: string }[];
  valor: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={e.segmentado} accessibilityRole="tablist">
      {opcoes.map((o) => {
        const ativo = o.valor === valor;
        return (
          <Pressable
            key={o.valor}
            onPress={() => onChange(o.valor)}
            accessibilityRole="tab"
            accessibilityState={{ selected: ativo }}
            style={[e.segmento, ativo && e.segmentoAtivo]}
          >
            <Text style={[e.segmentoTexto, ativo && e.segmentoTextoAtivo]}>
              {o.rotulo}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// ------------------------------------------------- situação e miniaturas

// a palavra vai junto da cor, para a situação não depender só dela
export function EtiquetaSituacao({ situacao }: { situacao: SituacaoEstoque }) {
  return (
    <Selo
      texto={ROTULO_SITUACAO_CURTO[situacao]}
      cor={CORES_SITUACAO[situacao].texto}
      rotuloAcessivel={ROTULO_SITUACAO[situacao]}
    />
  );
}

// Palavra curta em maiúsculas pequenas, na cor pedida.
export function Selo({
  texto,
  cor = cores.textoSuave,
  rotuloAcessivel,
}: {
  texto: string;
  cor?: string;
  rotuloAcessivel?: string;
}) {
  return (
    <View accessible accessibilityLabel={rotuloAcessivel ?? texto}>
      <Text style={[e.seloTexto, { color: cor }]}>{texto}</Text>
    </View>
  );
}

// Barrinha de nível com a palavra da situação. `nivel` vem de
// nivelDoEstoque: de 0 a 1, com o mínimo a um terço; null quando o
// produto não tem mínimo, e aí aparece só a palavra.
export function NivelEstoque({
  situacao,
  nivel,
}: {
  situacao: SituacaoEstoque;
  nivel: number | null;
}) {
  const c = CORES_SITUACAO[situacao];
  return (
    <View style={e.nivel}>
      {nivel !== null && (
        <View style={e.nivelTrilho} importantForAccessibility="no">
          <View
            style={[
              e.nivelCheio,
              { width: `${nivel * 100}%`, backgroundColor: c.desenho },
            ]}
          />
          <View style={e.nivelMinimo} />
        </View>
      )}
      <Text style={[e.seloTexto, { color: c.texto }]}>
        {ROTULO_SITUACAO_CURTO[situacao]}
      </Text>
    </View>
  );
}

// Quadrado com a inicial ou com um ícone. Tem a cor do fundo da tela,
// então só aparece dentro de um card.
export function Miniatura({
  texto,
  icone,
  tamanho = 40,
}: {
  texto?: string;
  icone?: NomeIcone;
  tamanho?: number;
}) {
  return (
    <View
      style={[e.miniatura, { width: tamanho, height: tamanho }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {icone ? (
        <Ionicons name={icone} size={tamanho * 0.5} color={cores.azulProfundo} />
      ) : (
        <Text style={e.miniaturaTexto}>
          {(texto ?? "?").trim().charAt(0).toUpperCase()}
        </Text>
      )}
    </View>
  );
}

// ------------------------------------------------------------------ FAB

export function BotaoFlutuante({
  rotulo,
  onPress,
}: {
  rotulo: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      style={({ pressed }) => [
        e.fab,
        pressed && { backgroundColor: cores.azulNoite },
      ]}
    >
      <Ionicons name="add" size={28} color={cores.whiteLilac} />
    </Pressable>
  );
}

// ------------------------------------------------------------------ avisos

// O sinal muda de forma em cada tipo, e o leitor de tela diz o nome do
// tipo: o aviso não depende só da cor do aro.
const TIPO_AVISO = {
  info: { nome: "Informação", aro: cores.azulAco, sinal: "information" },
  atencao: { nome: "Atenção", aro: cores.baixo, sinal: "alert" },
  sucesso: { nome: "Sucesso", aro: cores.ok, sinal: "checkmark" },
  erro: { nome: "Erro", aro: cores.critico, sinal: "close" },
} as const;

export function Aviso({
  texto,
  tipo = "info",
}: {
  texto: string;
  tipo?: keyof typeof TIPO_AVISO;
}) {
  const t = TIPO_AVISO[tipo];
  return (
    <View
      accessible
      accessibilityRole="alert"
      accessibilityLabel={`${t.nome}: ${texto}`}
      style={e.aviso}
    >
      <View style={[e.avisoSinal, { borderColor: t.aro }]}>
        <Ionicons name={t.sinal} size={18} color={cores.whiteLilac} />
      </View>
      <Text style={e.avisoTexto}>{texto}</Text>
    </View>
  );
}

export function ListaVazia({
  texto,
  icone = "file-tray-outline",
  acao,
}: {
  texto: string;
  icone?: NomeIcone;
  acao?: { titulo: string; onPress: () => void };
}) {
  return (
    <View style={e.vazio}>
      <Ionicons
        name={icone}
        size={40}
        color={cores.textoSuave}
        accessibilityElementsHidden
        importantForAccessibility="no"
      />
      <Text style={[e.vazioTexto, { marginTop: espaco.md }]}>{texto}</Text>
      {acao && <Botao titulo={acao.titulo} onPress={acao.onPress} />}
    </View>
  );
}

// Tela inteira de erro ao carregar, com o caminho para tentar de novo.
export function ErroDeTela({
  texto,
  onTentar,
}: {
  texto: string;
  onTentar: () => void;
}) {
  return (
    <View style={e.erroDeTela}>
      <Aviso tipo="erro" texto={texto} />
      <Botao titulo="Tentar novamente" onPress={onTentar} />
    </View>
  );
}

export function Carregando({ texto = "Carregando..." }: { texto?: string }) {
  return (
    <View style={[e.vazio, { flex: 1, justifyContent: "center", backgroundColor: cores.fundo }]}>
      <ActivityIndicator size="large" color={cores.azulProfundo} />
      <Text style={[e.vazioTexto, { marginTop: espaco.md }]}>{texto}</Text>
    </View>
  );
}

// Fundo e margens padrão das telas (docs/07, seção Telas).
export const estiloTela = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: espaco.md, paddingTop: espaco.xs, paddingBottom: espaco.xl },
});

const e = StyleSheet.create({
  botao: {
    minHeight: 52,
    borderRadius: raio.padrao,
    borderWidth: 1.5,
    paddingHorizontal: espaco.lg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: espaco.sm,
  },
  // sombra só no botão principal (docs/07)
  botaoPrincipal: {
    elevation: 4,
    shadowColor: cores.azulProfundo,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  botaoConteudo: { flexDirection: "row", alignItems: "center", gap: espaco.sm },
  botaoComQuadrado: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // o quadrado encosta mais na borda que o texto
    marginRight: -espaco.md + 2,
  },
  botaoQuadrado: {
    width: 38,
    height: 38,
    borderRadius: raio.pequeno,
    backgroundColor: cores.whiteLilac,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoTexto: { fontSize: fonte.botao, fontFamily: familia.numero },
  link: {
    minHeight: ALVO_TOQUE,
    justifyContent: "center",
    paddingHorizontal: espaco.xs,
  },
  linkTexto: { color: cores.azulProfundo, fontSize: fonte.corpo - 1, fontWeight: "700" },
  campoGrupo: { marginBottom: espaco.md },
  campoRotulo: {
    fontSize: fonte.rotulo,
    fontWeight: "700",
    color: cores.texto,
    marginBottom: 6,
  },
  campo: {
    minHeight: ALVO_TOQUE,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: cores.bordaCampo,
    borderRadius: raio.padrao,
    paddingHorizontal: espaco.md,
    backgroundColor: cores.whiteLilac,
    gap: espaco.sm,
  },
  campoFocado: { borderColor: cores.azulMedio, borderWidth: 1.5 },
  campoErro: { borderColor: cores.saida, borderWidth: 1.5 },
  campoTexto: {
    flex: 1,
    minHeight: ALVO_TOQUE,
    fontSize: fonte.corpo,
    color: cores.texto,
  },
  // área de toque do ícone-botão dentro do campo
  campoBotaoIcone: {
    minWidth: ALVO_TOQUE,
    minHeight: ALVO_TOQUE,
    marginRight: -espaco.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  campoAjuda: {
    fontSize: fonte.legenda - 1,
    color: cores.textoSuave,
    marginTop: espaco.xs,
  },
  campoErroTexto: {
    fontSize: fonte.legenda - 1,
    color: cores.saida,
    marginTop: espaco.xs,
    fontWeight: "600",
  },
  busca: {
    minHeight: ALVO_TOQUE,
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.sm,
    borderWidth: 1,
    borderColor: cores.bordaCampo,
    borderRadius: raio.padrao,
    paddingHorizontal: espaco.md,
    backgroundColor: cores.whiteLilac,
  },
  buscaTexto: { flex: 1, fontSize: fonte.corpo, color: cores.texto, minHeight: ALVO_TOQUE },
  // sem contorno e sem sombra: o card aparece por ser mais claro que o fundo
  cartao: {
    backgroundColor: cores.whiteLilac,
    borderRadius: raio.padrao,
    padding: espaco.md,
    marginBottom: espaco.sm,
  },
  tituloSecao: {
    fontSize: fonte.secao,
    fontFamily: familia.numero,
    color: cores.texto,
    marginBottom: espaco.sm,
  },
  // o toque tem 48 de altura; o desenho do filtro, 38
  chipToque: { minHeight: ALVO_TOQUE, justifyContent: "center" },
  chip: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    borderRadius: raio.pequeno,
    backgroundColor: cores.whiteLilac,
    borderWidth: 1,
    borderColor: cores.bordaCampo,
  },
  chipAtivo: { backgroundColor: cores.azulNoite, borderColor: cores.azulNoite },
  chipTexto: { fontSize: fonte.legenda, color: cores.texto, fontWeight: "500" },
  chipTextoAtivo: { color: cores.whiteLilac, fontWeight: "700" },
  chipContagem: { fontFamily: familia.numero, fontSize: 12, color: cores.textoSuave },
  chipContagemAtiva: { color: cores.azulBruma },
  segmentado: {
    flexDirection: "row",
    backgroundColor: cores.azulNoite,
    borderRadius: raio.padrao,
    padding: 4,
    marginBottom: espaco.md,
  },
  segmento: {
    flex: 1,
    minHeight: ALVO_TOQUE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: raio.pequeno,
  },
  segmentoAtivo: { backgroundColor: cores.whiteLilac },
  // o escolhido muda o fundo, a cor e o peso, não só a cor
  segmentoTexto: { fontSize: fonte.corpo - 1, fontWeight: "600", color: cores.azulBruma },
  segmentoTextoAtivo: { color: cores.azulNoite, fontWeight: "800" },
  seloTexto: {
    fontSize: fonte.badge,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  nivel: { flexDirection: "row", alignItems: "center", gap: espaco.sm, marginTop: 6 },
  nivelTrilho: { width: 96, height: 4, borderRadius: 2, backgroundColor: cores.borda },
  nivelCheio: { height: 4, borderRadius: 2 },
  // o risco do mínimo, a um terço do trilho
  nivelMinimo: {
    position: "absolute",
    left: "33.33%",
    top: -3,
    bottom: -3,
    width: 1.5,
    backgroundColor: cores.bordaCampo,
  },
  miniatura: {
    borderRadius: raio.pequeno,
    backgroundColor: cores.fundo,
    alignItems: "center",
    justifyContent: "center",
  },
  miniaturaTexto: { color: cores.azulProfundo, fontWeight: "800", fontSize: 16 },
  fab: {
    position: "absolute",
    right: 16,
    bottom: 16,
    width: 56,
    height: 56,
    borderRadius: raio.padrao,
    backgroundColor: cores.azulProfundo,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: cores.azulProfundo,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  aviso: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 11,
    paddingHorizontal: espaco.md,
    borderRadius: raio.padrao,
    backgroundColor: cores.whiteLilac,
    marginBottom: espaco.md,
  },
  // círculo Preto suave com aro na cor do tipo
  avisoSinal: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    backgroundColor: cores.texto,
    alignItems: "center",
    justifyContent: "center",
  },
  avisoTexto: { flex: 1, color: cores.texto, fontSize: fonte.legenda, lineHeight: 19 },
  rodape: { paddingHorizontal: espaco.md, paddingTop: espaco.sm, backgroundColor: cores.fundo },
  erroDeTela: { flex: 1, backgroundColor: cores.fundo, padding: espaco.md },
  vazio: { padding: espaco.xl, alignItems: "center" },
  vazioTexto: {
    fontSize: fonte.corpo,
    color: cores.textoSuave,
    textAlign: "center",
    marginBottom: espaco.md,
  },
});
