// Ponto de entrada. Decide entre as telas de acesso e a área autenticada.

import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { AppState, BackHandler, Platform, ScrollView, Text, View } from "react-native";

import LoginScreen from "./src/screens/LoginScreen";
import CadastroScreen from "./src/screens/CadastroScreen";
import RecuperarSenhaScreen from "./src/screens/RecuperarSenhaScreen";
import Navegacao, { type PedidoDeLista } from "./src/navigation/Navegacao";
import { Aviso, Botao, Carregando } from "./src/components/base";
import { obterBanco } from "./src/database/conexao";
import { encerrarSessao } from "./src/services/authService";
import {
  aoTocarNotificacao,
  atualizarResumoDiario,
  semEsperar,
} from "./src/services/notificacoesService";
import { aoVoltarARede } from "./src/services/rede";
import {
  aoTerminarSincronizacao,
  pedirSincronizacao,
} from "./src/services/sincronizacaoService";
import { cores, espaco } from "./src/theme/tema";

type Tela =
  | "carregando"
  | "login"
  | "cadastro"
  | "recuperar"
  | "app"
  | "falha"
  | "semBanco";

export default function App() {
  const [tela, setTela] = useState<Tela>("carregando");
  const [erro, setErro] = useState<string | null>(null);
  const [tentativa, setTentativa] = useState(0);
  const [abrirLista, setAbrirLista] = useState<PedidoDeLista | null>(null);
  // Sora: a letra dos títulos e dos números (docs/07). Se o arquivo falhar,
  // o app segue com a fonte do sistema em vez de ficar preso na abertura.
  const [fontesProntas, erroFontes] = useFonts({
    Sora_600SemiBold: require("./assets/fonts/Sora_600SemiBold.ttf"),
    Sora_700Bold: require("./assets/fonts/Sora_700Bold.ttf"),
  });

  // notificação tocada, inclusive a que abriu o app: o pedido fica guardado
  // e é atendido assim que a área autenticada estiver na tela
  useEffect(
    () => aoTocarNotificacao((filtro) => setAbrirLista({ filtro, vez: Date.now() })),
    [],
  );

  // abrir o banco cria o esquema e a carga inicial na primeira vez
  useEffect(() => {
    let cancelado = false;

    // expo-sqlite não funciona no navegador, então avisa em vez de
    // deixar estourar erro de banco
    if (Platform.OS === "web") {
      setTela("semBanco");
      return;
    }

    (async () => {
      try {
        await obterBanco();
        if (!cancelado) setTela("login");
      } catch (e) {
        if (!cancelado) {
          setErro(e instanceof Error ? e.message : String(e));
          setTela("falha");
        }
      }
    })();
    return () => {
      cancelado = true;
    };
  }, [tentativa]);

  // botão voltar do Android: nas telas de acesso volta ao login, em vez
  // de fechar o aplicativo
  useEffect(() => {
    if (tela !== "cadastro" && tela !== "recuperar") return;
    const assinatura = BackHandler.addEventListener("hardwareBackPress", () => {
      setTela("login");
      return true;
    });
    return () => assinatura.remove();
  }, [tela]);

  // sincroniza ao entrar, ao voltar do segundo plano e quando a rede volta
  // (AC6b.4); sem conta no servidor ou sem rede, a sincronização não faz nada
  useEffect(() => {
    if (tela !== "app") return;
    pedirSincronizacao(0);
    // o resumo de vencimento das 9h sai com a contagem atualizada (R8b)
    semEsperar(atualizarResumoDiario());
    const assinatura = AppState.addEventListener("change", (estado) => {
      if (estado === "active") pedirSincronizacao(0);
    });
    const pararDeOuvirRede = aoVoltarARede(() => pedirSincronizacao(0));
    const pararDeOuvirSincronizacao = aoTerminarSincronizacao(() =>
      semEsperar(atualizarResumoDiario()),
    );
    return () => {
      assinatura.remove();
      pararDeOuvirRede();
      pararDeOuvirSincronizacao();
    };
  }, [tela]);

  function sair() {
    encerrarSessao();
    setTela("login");
  }

  if (!fontesProntas && !erroFontes) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Carregando texto="Preparando o aplicativo..." />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {tela === "carregando" && (
        <Carregando texto="Preparando o banco local..." />
      )}

      {tela === "semBanco" && (
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            padding: espaco.lg,
            backgroundColor: cores.fundo,
            maxWidth: 560,
            alignSelf: "center",
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: "800",
              color: cores.texto,
              marginBottom: espaco.md,
            }}
          >
            StockEasy
          </Text>
          <Aviso
            tipo="info"
            texto={
              "Este aplicativo guarda os dados em SQLite, no próprio aparelho. " +
              "O módulo de banco não tem implementação para navegador, então a " +
              "execução precisa acontecer em um celular ou emulador."
            }
          />
          <Text
            style={{
              fontSize: 14,
              color: cores.texto,
              lineHeight: 22,
              marginBottom: espaco.md,
            }}
          >
            Para executar no celular: rode{" "}
            <Text style={{ fontWeight: "700" }}>npx expo start</Text> na pasta
            do projeto e abra o projeto a partir do próprio terminal, para o
            Expo CLI instalar a versão do Expo Go compatível com este SDK. O
            celular e o computador precisam estar na mesma rede.
          </Text>
          <Text style={{ fontSize: 14, color: cores.texto, lineHeight: 22 }}>
            A escolha do SQLite está justificada em{" "}
            <Text style={{ fontWeight: "700" }}>docs/03-arquitetura.md</Text>: o
            banco local é o que permite operar sem conexão, requisito do
            ambiente de uso, onde o sinal falha no depósito da loja.
          </Text>
        </ScrollView>
      )}

      {tela === "falha" && (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            padding: espaco.lg,
            backgroundColor: cores.fundo,
          }}
        >
          <Aviso
            tipo="erro"
            texto={`Não foi possível preparar o banco de dados local. ${erro ?? ""}`}
          />
          <Botao
            titulo="Tentar novamente"
            onPress={() => {
              setErro(null);
              setTela("carregando");
              setTentativa((t) => t + 1);
            }}
          />
        </View>
      )}

      {tela === "login" && (
        <LoginScreen
          onEntrou={() => setTela("app")}
          irParaCadastro={() => setTela("cadastro")}
          irParaRecuperar={() => setTela("recuperar")}
        />
      )}

      {tela === "cadastro" && (
        <CadastroScreen
          onCadastrou={() => setTela("app")}
          voltar={() => setTela("login")}
        />
      )}

      {tela === "recuperar" && (
        <RecuperarSenhaScreen voltar={() => setTela("login")} />
      )}

      {tela === "app" && <Navegacao onSair={sair} abrirLista={abrirLista} />}
    </SafeAreaProvider>
  );
}
