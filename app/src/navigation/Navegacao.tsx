// Navegação: cinco abas na parte de baixo, com pilhas dentro de Produtos
// e de Ajustes.

import React from "react";
import { NavigationContainer, useNavigationContainerRef } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import PainelScreen from "../screens/PainelScreen";
import ProdutosScreen from "../screens/ProdutosScreen";
import ProdutoFormScreen from "../screens/ProdutoFormScreen";
import ProdutoDetalhesScreen from "../screens/ProdutoDetalhesScreen";
import MovimentacaoScreen from "../screens/MovimentacaoScreen";
import RelatoriosScreen from "../screens/RelatoriosScreen";
import AjustesScreen from "../screens/AjustesScreen";
import FornecedoresScreen from "../screens/FornecedoresScreen";
import type { NomeIcone } from "../components/base";
import { useSemInternet } from "../services/rede";
import { cores, familia, fonte, raio } from "../theme/tema";
import type { FiltroProdutos, RotasAbas, RotasAjustes, RotasProdutos } from "./rotas";

/** Pedido para abrir a lista de produtos filtrada, vindo de uma notificação. */
export interface PedidoDeLista {
  filtro: FiltroProdutos;
  // muda a cada toque, para o mesmo filtro poder ser pedido de novo
  vez: number;
}
import { ContextoSessao } from "./sessao";

const PilhaProdutosNav = createNativeStackNavigator<RotasProdutos>();
const PilhaAjustesNav = createNativeStackNavigator<RotasAjustes>();
const Abas = createBottomTabNavigator<RotasAbas>();

// Cabeçalho de docs/07: mesmo fundo da tela, sem sombra, título em Sora
// alinhado à esquerda.
const cabecalho = {
  headerStyle: { backgroundColor: cores.fundo },
  headerShadowVisible: false,
  headerTintColor: cores.texto,
  headerTitleAlign: "left" as const,
  headerTitleStyle: {
    fontSize: fonte.tituloVoltar,
    fontFamily: familia.titulo,
    color: cores.texto,
  },
  contentStyle: { backgroundColor: cores.fundo },
};

// Sem internet, uma nuvem cortada no canto do cabeçalho das cinco abas (US24).
// Não é botão: só informa, e some quando a rede volta.
function IconeSemInternet() {
  if (!useSemInternet()) return null;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel="Sem internet" style={e.semInternet}>
      <Ionicons name="cloud-offline-outline" size={22} color={cores.texto} />
    </View>
  );
}

const cabecalhoRaiz = {
  ...cabecalho,
  headerTitleStyle: { ...cabecalho.headerTitleStyle, fontSize: fonte.titulo },
  headerRight: () => <IconeSemInternet />,
};

// O cabeçalho das pilhas (Produtos e Ajustes) já recua 16 do canto, que é o
// padrão do Android; o das abas não recua, então recebe o mesmo valor.
const RECUO_DO_CABECALHO = 16;

function PilhaProdutos() {
  return (
    <PilhaProdutosNav.Navigator screenOptions={cabecalho}>
      <PilhaProdutosNav.Screen
        name="ProdutosLista"
        component={ProdutosScreen}
        options={{ title: "Produtos", ...cabecalhoRaiz }}
      />
      <PilhaProdutosNav.Screen
        name="ProdutoForm"
        component={ProdutoFormScreen}
        options={({ route }) => ({
          title: route.params?.id !== undefined ? "Editar produto" : "Novo produto",
        })}
      />
      <PilhaProdutosNav.Screen
        name="ProdutoDetalhes"
        component={ProdutoDetalhesScreen}
        options={{ title: "Detalhes do produto" }}
      />
    </PilhaProdutosNav.Navigator>
  );
}

function PilhaAjustes() {
  return (
    <PilhaAjustesNav.Navigator screenOptions={cabecalho}>
      <PilhaAjustesNav.Screen
        name="AjustesInicio"
        component={AjustesScreen}
        options={{ title: "Ajustes", ...cabecalhoRaiz }}
      />
      <PilhaAjustesNav.Screen
        name="Fornecedores"
        component={FornecedoresScreen}
        options={{ title: "Fornecedores" }}
      />
    </PilhaAjustesNav.Navigator>
  );
}

// Na aba ativa o ícone fica preenchido, claro, sobre uma base Azul-noite;
// nas outras, só o contorno: a diferença não fica só na cor.
function abaIcone(nome: string) {
  return ({ focused }: { focused: boolean }) => (
    <View style={[e.abaBase, focused && e.abaBaseAtiva]}>
      <Ionicons
        name={(focused ? nome : `${nome}-outline`) as NomeIcone}
        size={20}
        color={focused ? cores.whiteLilac : cores.textoSuave}
      />
    </View>
  );
}

function abaRotulo(texto: string) {
  return ({ color, focused }: { color: string; focused: boolean }) => (
    // A barra divide a largura em cinco: com a fonte do aparelho no máximo
    // "Movimentar" não cabe. O aumento para em 1,15 vez, numa linha só.
    <Text
      numberOfLines={1}
      maxFontSizeMultiplier={1.15}
      style={{
        color,
        fontSize: fonte.aba,
        fontWeight: focused ? "700" : "400",
      }}
    >
      {texto}
    </Text>
  );
}

export default function Navegacao({
  onSair,
  abrirLista,
}: {
  onSair: () => void;
  abrirLista?: PedidoDeLista | null;
}) {
  const sessao = React.useMemo(() => ({ sair: onSair }), [onSair]);
  // o app desenha atrás da barra de gestos do Android; a altura dela entra
  // na barra de abas, senão os rótulos ficam embaixo da linha de gestos
  const { bottom } = useSafeAreaInsets();
  const navegacao = useNavigationContainerRef<RotasAbas>();
  const [pronta, setPronta] = React.useState(false);

  // toque numa notificação: abre Produtos com o filtro dela (AC8b.4)
  React.useEffect(() => {
    if (!pronta || !abrirLista) return;
    navegacao.navigate("Produtos", {
      screen: "ProdutosLista",
      params: { filtro: abrirLista.filtro },
    });
  }, [pronta, abrirLista, navegacao]);

  return (
    <ContextoSessao.Provider value={sessao}>
      <NavigationContainer ref={navegacao} onReady={() => setPronta(true)}>
        <Abas.Navigator
          screenOptions={{
            ...cabecalhoRaiz,
            headerRightContainerStyle: { paddingRight: RECUO_DO_CABECALHO },
            tabBarActiveTintColor: cores.azulNoite,
            // com o teclado aberto a barra só tomaria espaço do formulário
            tabBarHideOnKeyboard: true,
            tabBarInactiveTintColor: cores.textoSuave,
            // altura confortável: a barra é tocada com o polegar, muitas
            // vezes com a outra mão ocupada
            tabBarStyle: {
              height: 64 + bottom,
              paddingBottom: 8 + bottom,
              paddingTop: 6,
              backgroundColor: cores.whiteLilac,
              borderTopColor: cores.borda,
            },
          }}
        >
          <Abas.Screen
            name="Início"
            component={PainelScreen}
            options={{
              title: "Início",
              tabBarIcon: abaIcone("home"),
              tabBarLabel: abaRotulo("Início"),
              // sem isto o leitor de tela recebe ", Início"
              tabBarAccessibilityLabel: "Início",
            }}
          />
          <Abas.Screen
            name="Produtos"
            component={PilhaProdutos}
            options={{
              headerShown: false,
              tabBarIcon: abaIcone("grid"),
              tabBarLabel: abaRotulo("Produtos"),
              // sem isto o leitor de tela recebe ", Produtos"
              tabBarAccessibilityLabel: "Produtos",
            }}
          />
          <Abas.Screen
            name="Movimentar"
            component={MovimentacaoScreen}
            options={{
              title: "Movimentar",
              tabBarIcon: abaIcone("swap-horizontal"),
              tabBarLabel: abaRotulo("Movimentar"),
              // sem isto o leitor de tela recebe ", Movimentar"
              tabBarAccessibilityLabel: "Movimentar",
            }}
          />
          <Abas.Screen
            name="Relatórios"
            component={RelatoriosScreen}
            options={{
              title: "Relatórios",
              tabBarIcon: abaIcone("bar-chart"),
              tabBarLabel: abaRotulo("Relatórios"),
              // sem isto o leitor de tela recebe ", Relatórios"
              tabBarAccessibilityLabel: "Relatórios",
            }}
          />
          <Abas.Screen
            name="Ajustes"
            component={PilhaAjustes}
            options={{
              headerShown: false,
              tabBarIcon: abaIcone("settings"),
              tabBarLabel: abaRotulo("Ajustes"),
              // sem isto o leitor de tela recebe ", Ajustes"
              tabBarAccessibilityLabel: "Ajustes",
            }}
          />
        </Abas.Navigator>
      </NavigationContainer>
    </ContextoSessao.Provider>
  );
}

const e = StyleSheet.create({
  abaBase: {
    width: 44,
    height: 30,
    borderRadius: raio.pequeno,
    alignItems: "center",
    justifyContent: "center",
  },
  abaBaseAtiva: { backgroundColor: cores.azulNoite },
  semInternet: { alignItems: "center", justifyContent: "center" },
});
