import { useCallback, useState } from "react";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Svg, { Path } from "react-native-svg";
import {
  Aviso,
  Cartao,
  Carregando,
  TituloSecao,
  ErroDeTela,
  estiloTela,
} from "../components/base";
import { LINHA_S } from "../components/FundoMarca";
import type { ResumoEstoque } from "../domain/tipos";
import type { FiltroProdutos, TelaAba } from "../navigation/rotas";
import { sessaoAtual } from "../services/authService";
import { resumoDoEstoque } from "../services/produtoService";
import { type ItemRanking, maisVendidos } from "../services/relatorioService";
import { prazoVencimento } from "../services/preferenciaService";
import { useSemInternet } from "../services/rede";
import { contar, DIAS_ALERTA_VENCIMENTO, formatarReais } from "../services/regras";
import {
  aoTerminarSincronizacao,
  avisoDoPainel,
  avisoSemInternet,
  estadoDaSincronizacao,
  type AvisoDeTela,
} from "../services/sincronizacaoService";
import { ALVO_TOQUE, cores, espaco, familia, fonte, raio } from "../theme/tema";

export default function PainelScreen({ navigation }: TelaAba<"Início">) {
  const [resumo, setResumo] = useState<ResumoEstoque | null>(null);
  const [ranking, setRanking] = useState<ItemRanking[]>([]);
  // desenho aprovado em 05/11 (item 02): um aviso de sincronização por vez
  const [avisoSincronizacao, setAvisoSincronizacao] = useState<AvisoDeTela | null>(null);
  // sem internet, um aviso no topo (US24); a frase depende de haver conta
  // no servidor para onde enviar
  const semInternet = useSemInternet();
  const [temConta, setTemConta] = useState(false);
  // prazo escolhido em Ajustes, o mesmo usado na contagem (US14)
  const [prazo, setPrazo] = useState<number>(DIAS_ALERTA_VENCIMENTO);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const usuario = sessaoAtual();

  const carregar = useCallback(async () => {
    try {
      const [r, m, s, dias] = await Promise.all([
        resumoDoEstoque(),
        maisVendidos(5),
        estadoDaSincronizacao(),
        prazoVencimento(),
      ]);
      setResumo(r);
      setRanking(m);
      setAvisoSincronizacao(avisoDoPainel(s));
      setTemConta(s.temConta);
      setPrazo(dias);
      setErro(null);
    } catch {
      setErro("Não foi possível carregar o resumo do estoque.");
    }
  }, []);

  // Recarrega ao voltar para a aba, porque uma movimentação em outra tela
  // muda esses números, e quando uma sincronização termina, porque o saldo
  // pode ter vindo do servidor.
  useFocusEffect(
    useCallback(() => {
      carregar();
      return aoTerminarSincronizacao(() => {
        void carregar();
      });
    }, [carregar]),
  );

  if (!resumo) {
    if (!erro) return <Carregando texto="Carregando o resumo do estoque..." />;
    return <ErroDeTela texto={erro} onTentar={carregar} />;
  }


  const primeiroNome = usuario?.nome.split(" ")[0] ?? "usuário";
  const perfil =
    usuario?.tipoPerfil === "PROPRIETARIO" ? "Proprietário" : "Operador";
  // conta cujo nome já é o perfil não repete a palavra
  const saudacao =
    primeiroNome === perfil
      ? `Olá, ${primeiroNome}`
      : `Olá, ${primeiroNome} · ${perfil}`;

  // RN01: o valor do estoque já chega nulo da camada de negócio para o
  // operador; a tela só decide o que mostrar no lugar
  const valor = resumo.valorTotalEstoque;

  function abrirProdutos(filtro: FiltroProdutos) {
    navigation.navigate("Produtos", {
      screen: "ProdutosLista",
      params: { filtro },
    });
  }

  return (
    <ScrollView
      style={e.tela}
      contentContainerStyle={e.conteudo}
      refreshControl={
        <RefreshControl
          refreshing={atualizando}
          colors={[cores.azulProfundo]}
          onRefresh={async () => {
            setAtualizando(true);
            await carregar();
            setAtualizando(false);
          }}
        />
      }
    >
      <Text style={e.saudacao}>{saudacao}</Text>

      {semInternet && <Aviso tipo="info" texto={avisoSemInternet(temConta).texto} />}
      {!!erro && <Aviso tipo="erro" texto={erro} />}

      <View
        style={e.destaque}
        accessible
        accessibilityLabel={
          valor !== null
            ? `Valor total do estoque: ${formatarReais(valor)}. ${resumo.totalProdutos} produtos ativos.`
            : `${resumo.totalProdutos} produtos ativos.`
        }
      >
        {/* a linha em S do logo, só o traço, como marca ao fundo */}
        {/* o viewBox mostra só a curva de cima: se o card crescer com a
            fonte do aparelho, o resto do traço não passa por trás do texto */}
        <Svg viewBox="0 17 50 50" style={e.destaqueMarca} pointerEvents="none">
          <Path d={LINHA_S} fill="none" stroke={cores.marcaTraco} strokeWidth={9} />
        </Svg>
        {valor !== null ? (
          <>
            <Text style={e.destaqueRotulo}>Valor total do estoque</Text>
            <Text style={e.destaqueValor}>{formatarReais(valor)}</Text>
            <Text style={e.destaqueRodape}>
              {resumo.totalProdutos} produtos ativos · pelo preço de custo
            </Text>
          </>
        ) : (
          <>
            <Text style={e.destaqueRotulo}>Produtos ativos</Text>
            <Text style={e.destaqueValor}>{resumo.totalProdutos}</Text>
            <Text style={e.destaqueRodape}>no estoque desta loja</Text>
          </>
        )}
      </View>

      <View style={e.grade}>
        <Indicador
          valor={resumo.produtosCriticos}
          rotulo="No mínimo ou abaixo"
          cor={resumo.produtosCriticos > 0 ? cores.critico : cores.borda}
          onPress={() => abrirProdutos("CRITICO")}
        />
        <Indicador
          valor={resumo.produtosVencendo}
          rotulo={`Vencendo em ${prazo} dias`}
          cor={resumo.produtosVencendo > 0 ? cores.baixo : cores.borda}
          onPress={() => abrirProdutos("VENCENDO")}
        />
      </View>

      {avisoSincronizacao && (
        <Aviso tipo={avisoSincronizacao.tipo} texto={avisoSincronizacao.texto} />
      )}

      <View style={e.secao}>
        <TituloSecao texto="Mais vendidos" />
      </View>
      {ranking.length === 0 ? (
        <Cartao>
          <Text style={e.vazio}>
            Nenhuma venda registrada ainda. Registre uma saída do tipo Venda
            para o ranking aparecer.
          </Text>
        </Cartao>
      ) : (
        ranking.map((item, posicao) => (
          <View
            key={item.produtoId}
            style={e.vendido}
            accessible
            accessibilityLabel={`${item.nome}: ${contar(item.total, "unidade vendida", "unidades vendidas")}`}
          >
            <Text style={e.vendidoPosicao}>{posicao + 1}</Text>
            <Text style={e.vendidoNome} numberOfLines={2}>
              {item.nome}
            </Text>
            <View style={e.vendidoQuantidade}>
              <Text style={e.vendidoNumero}>{item.total}</Text>
              <Text style={e.vendidoUnidade}>un.</Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

function Indicador({
  valor,
  rotulo,
  cor,
  onPress,
}: {
  valor: number;
  rotulo: string;
  cor: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [e.indicador, pressed && { opacity: 0.8 }]}
      accessibilityRole="button"
      accessibilityLabel={`${contar(valor, "produto", "produtos")}: ${rotulo}`}
      accessibilityHint="Abre a lista de produtos com este filtro"
    >
      {/* a cor da situação fica na barra lateral; o número fica no texto */}
      <View style={[e.indicadorBarra, { backgroundColor: cor }]} />
      <View style={e.indicadorTexto}>
        <Text style={e.indicadorValor}>{valor}</Text>
        <Text style={e.indicadorRotulo}>{rotulo}</Text>
      </View>
    </Pressable>
  );
}

const e = StyleSheet.create({
  tela: estiloTela.tela,
  conteudo: { padding: espaco.md, paddingTop: 0 },
  saudacao: {
    fontSize: fonte.legenda,
    color: cores.textoSuave,
    marginBottom: espaco.md,
  },
  // resumo em destaque: Azul-noite, com sombra e a marca ao fundo
  destaque: {
    backgroundColor: cores.azulNoite,
    borderRadius: raio.grande,
    padding: espaco.lg,
    marginBottom: espaco.sm,
    overflow: "hidden",
    elevation: 6,
    shadowColor: cores.azulNoite,
    shadowOpacity: 0.24,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  destaqueMarca: { position: "absolute", right: 0, top: 0, width: 130, height: 130 },
  destaqueRotulo: { color: cores.azulBruma, fontSize: fonte.legenda },
  destaqueValor: {
    color: cores.whiteLilac,
    fontSize: fonte.destaque,
    fontFamily: familia.titulo,
    marginVertical: 2,
  },
  destaqueRodape: { color: cores.azulBruma, fontSize: fonte.legenda - 1 },
  grade: { flexDirection: "row", gap: espaco.sm, marginBottom: espaco.sm },
  indicador: {
    flex: 1,
    flexDirection: "row",
    gap: 10,
    backgroundColor: cores.whiteLilac,
    borderRadius: raio.padrao,
    paddingVertical: 12,
    paddingHorizontal: 10,
    minHeight: ALVO_TOQUE,
  },
  indicadorBarra: { width: 4, borderRadius: 2 },
  indicadorTexto: { flex: 1 },
  indicadorValor: { fontSize: fonte.kpi, fontFamily: familia.titulo, color: cores.texto },
  indicadorRotulo: {
    fontSize: fonte.legenda,
    color: cores.textoSuave,
    marginTop: 2,
  },
  secao: { marginTop: espaco.sm },
  vazio: { fontSize: fonte.corpo, color: cores.textoSuave },
  vendido: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.md,
    backgroundColor: cores.whiteLilac,
    borderRadius: raio.padrao,
    paddingVertical: 12,
    paddingHorizontal: espaco.md,
    marginBottom: espaco.sm,
    minHeight: 56,
  },
  vendidoPosicao: { width: 20, fontFamily: familia.numero, fontSize: 18, color: cores.textoSuave },
  vendidoNome: { flex: 1, fontSize: fonte.corpo, fontWeight: "600", color: cores.texto },
  vendidoQuantidade: { flexDirection: "row", alignItems: "baseline", gap: 3 },
  vendidoNumero: { fontFamily: familia.numero, fontSize: fonte.quantidade, color: cores.texto },
  vendidoUnidade: { fontSize: fonte.badge, color: cores.textoSuave },
});
