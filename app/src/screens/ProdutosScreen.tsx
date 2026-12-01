import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import {
  Aviso,
  BotaoFlutuante,
  CampoBusca,
  Carregando,
  Chip,
  ListaVazia,
  NivelEstoque,
  ErroDeTela,
  estiloTela,
} from "../components/base";
import { ROTULO_SITUACAO, type ProdutoVisivel } from "../domain/tipos";
import { useAvisoDeRetorno } from "../navigation/avisoDeRetorno";
import type { FiltroProdutos, TelaProdutos } from "../navigation/rotas";
import { prazoVencimento } from "../services/preferenciaService";
import { listarProdutos } from "../services/produtoService";
import {
  classificarEstoque,
  contar,
  DIAS_ALERTA_VENCIMENTO,
  diasParaVencer,
  estaVencendo,
  nivelDoEstoque,
} from "../services/regras";
import { ALVO_TOQUE, cores, espaco, familia, fonte, raio } from "../theme/tema";

const FILTROS: { valor: FiltroProdutos; rotulo: string }[] = [
  { valor: "TODOS", rotulo: "Todos" },
  { valor: "CRITICO", rotulo: "Críticos" },
  { valor: "BAIXO", rotulo: "Baixos" },
  { valor: "VENCENDO", rotulo: "Vencendo" },
];

// o prazo é o escolhido em Ajustes (US14), o mesmo do Painel
function passaNoFiltro(p: ProdutoVisivel, filtro: FiltroProdutos, prazo: number): boolean {
  if (filtro === "TODOS") return true;
  if (filtro === "VENCENDO") return estaVencendo(p.dataValidade, new Date(), prazo);
  return classificarEstoque(p.estoqueAtual, p.estoqueMinimo) === filtro;
}

function textoValidade(dias: number): string {
  if (dias < 0) return `Venceu há ${-dias} dia${dias === -1 ? "" : "s"}`;
  if (dias === 0) return "Vence hoje";
  return `Vence em ${dias} dia${dias === 1 ? "" : "s"}`;
}

export default function ProdutosScreen({
  route,
  navigation,
}: TelaProdutos<"ProdutosLista">) {
  const [produtos, setProdutos] = useState<ProdutoVisivel[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [termo, setTermo] = useState("");
  const [filtro, setFiltro] = useState<FiltroProdutos>("TODOS");
  const [prazo, setPrazo] = useState<number>(DIAS_ALERTA_VENCIMENTO);
  const [tentativa, setTentativa] = useState(0);

  // Recarrega ao focar a tela e a cada letra da busca. Se uma busca antiga
  // responder depois da atual, a resposta dela é descartada.
  useFocusEffect(
    useCallback(() => {
      let atual = true;
      Promise.all([listarProdutos(termo), prazoVencimento()])
        .then(([lista, dias]) => {
          if (!atual) return;
          setProdutos(lista);
          setPrazo(dias);
          setErro(null);
        })
        .catch(() => {
          if (atual) setErro("Não foi possível carregar os produtos.");
        });
      return () => {
        atual = false;
      };
    }, [termo, tentativa]),
  );

  // filtro vindo dos cartões do painel; consumido e limpo, para a próxima
  // navegação com o mesmo filtro também ser percebida como mudança
  useEffect(() => {
    const vindo = route.params?.filtro;
    if (!vindo) return;
    setFiltro(vindo);
    navigation.setParams({ filtro: undefined });
  }, [route.params?.filtro, navigation]);

  const sucesso = useAvisoDeRetorno(route.params?.aviso, () =>
    navigation.setParams({ aviso: undefined }),
  );

  const visiveis = useMemo(
    () => (produtos ?? []).filter((p) => passaNoFiltro(p, filtro, prazo)),
    [produtos, filtro, prazo],
  );

  const tentarDeNovo = () => setTentativa((t) => t + 1);

  if (!produtos) {
    if (!erro) return <Carregando texto="Carregando produtos..." />;
    return <ErroDeTela texto={erro} onTentar={tentarDeNovo} />;
  }

  const novo = () => navigation.navigate("ProdutoForm");
  // quantidade de cada filtro, contada na lista que a busca já trouxe
  const quantos = (f: FiltroProdutos) =>
    produtos.filter((p) => passaNoFiltro(p, f, prazo)).length;

  return (
    <View style={e.tela}>
      <View style={e.topo}>
        {!!sucesso && <Aviso tipo="sucesso" texto={sucesso} />}
        <Text style={e.total}>
          {produtos.length} {produtos.length === 1 ? "item" : "itens"}
        </Text>
        <CampoBusca
          valor={termo}
          onChangeText={setTermo}
          placeholder="Nome ou código de barras"
          rotuloAcessivel="Buscar produto por nome ou código de barras"
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={e.filtros}
          accessibilityRole="radiogroup"
          accessibilityLabel="Filtrar por situação"
        >
          {FILTROS.map((f) => (
            <Chip
              key={f.valor}
              rotulo={f.rotulo}
              contagem={quantos(f.valor)}
              ativo={filtro === f.valor}
              onPress={() => setFiltro(f.valor)}
            />
          ))}
        </ScrollView>
        {!!erro && <Aviso tipo="erro" texto={erro} />}
      </View>

      <FlatList
        data={visiveis}
        keyExtractor={(p) => String(p.id)}
        contentContainerStyle={e.lista}
        ListEmptyComponent={
          <ListaVazia
            icone="cube-outline"
            texto={
              termo.length > 0
                ? `Nenhum produto encontrado para "${termo}".`
                : filtro !== "TODOS"
                  ? "Nenhum produto nesta situação."
                  : "Nenhum produto cadastrado ainda."
            }
            acao={
              termo.length === 0 && filtro === "TODOS"
                ? { titulo: "Cadastrar primeiro produto", onPress: novo }
                : undefined
            }
          />
        }
        renderItem={({ item }) => {
          const situacao = classificarEstoque(item.estoqueAtual, item.estoqueMinimo);
          const dias = diasParaVencer(item.dataValidade);
          const vencendo = estaVencendo(item.dataValidade, new Date(), prazo);
          return (
            <Pressable
              onPress={() => navigation.navigate("ProdutoDetalhes", { id: item.id })}
              accessibilityRole="button"
              accessibilityLabel={
                `${item.nome}. ${contar(item.estoqueAtual, "unidade", "unidades")}, mínimo ` +
                `${item.estoqueMinimo}. ${ROTULO_SITUACAO[situacao]}.` +
                (vencendo && dias !== null ? ` ${textoValidade(dias)}.` : "")
              }
              style={({ pressed }) => [e.item, pressed && { opacity: 0.7 }]}
            >
              <View style={e.itemInfo}>
                <Text style={e.itemNome} numberOfLines={2}>
                  {item.nome}
                </Text>
                <NivelEstoque
                  situacao={situacao}
                  nivel={nivelDoEstoque(item.estoqueAtual, item.estoqueMinimo)}
                />
                {vencendo && dias !== null && (
                  <Text style={e.itemValidade}>{textoValidade(dias)}</Text>
                )}
              </View>
              <View style={e.itemQuantidade}>
                <Text style={e.itemNumero}>{item.estoqueAtual}</Text>
                <Text style={e.itemUnidade}>un.</Text>
              </View>
            </Pressable>
          );
        }}
      />

      <BotaoFlutuante rotulo="Cadastrar produto" onPress={novo} />
    </View>
  );
}

const e = StyleSheet.create({
  tela: estiloTela.tela,
  topo: { paddingHorizontal: espaco.md, paddingBottom: espaco.xs },
  total: { fontSize: fonte.legenda, color: cores.textoSuave, marginBottom: espaco.sm },
  filtros: { gap: espaco.sm, paddingVertical: espaco.sm },
  lista: { paddingHorizontal: espaco.md, paddingBottom: 96 },
  // card sem miniatura: nome e barrinha à esquerda, quantidade à direita
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.md,
    backgroundColor: cores.whiteLilac,
    borderRadius: raio.padrao,
    paddingVertical: 12,
    paddingHorizontal: espaco.md,
    marginBottom: espaco.sm,
    minHeight: ALVO_TOQUE + 16,
  },
  itemInfo: { flex: 1 },
  itemNome: { fontSize: fonte.corpo, fontWeight: "600", color: cores.texto },
  itemValidade: {
    fontSize: fonte.legenda - 1,
    color: cores.textoBaixo,
    fontWeight: "600",
    marginTop: 4,
  },
  itemQuantidade: { flexDirection: "row", alignItems: "baseline", gap: 3 },
  itemNumero: { fontFamily: familia.numero, fontSize: fonte.quantidade, color: cores.texto },
  itemUnidade: { fontSize: fonte.badge, color: cores.textoSuave },
});
