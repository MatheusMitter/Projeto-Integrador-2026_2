// Ajustes: perfil, cadastros auxiliares, sincronização, avisos e saída. A
// sincronização segue o desenho aprovado em 05/11 (item 01 da 4.3.2): o
// botão fica no cartão do estado que ele muda, e "Sair" fica sozinho no fim.
// O cartão "Avisos" segue o desenho da Fase 5 (item 01), aprovado em 05/11.

import { useCallback, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import {
  Aviso,
  Botao,
  Cartao,
  estiloTela,
  type NomeIcone,
  Segmentado,
} from "../components/base";
import type { TelaAjustes } from "../navigation/rotas";
import { useSessao } from "../navigation/sessao";
import { sessaoAtual } from "../services/authService";
import { useSemInternet } from "../services/rede";
import {
  atualizarResumoDiario,
  desligarNotificacoes,
  ligarNotificacoes,
  semEsperar,
} from "../services/notificacoesService";
import {
  gravarPrazoVencimento,
  notificacoesLigadas,
  prazoVencimento,
} from "../services/preferenciaService";
import {
  DIAS_ALERTA_VENCIMENTO,
  PRAZOS_VENCIMENTO,
  type PrazoVencimento,
} from "../services/regras";
import {
  aoComecarSincronizacao,
  aoTerminarSincronizacao,
  avisoDoResultado,
  avisoSemInternet,
  descricaoDaSincronizacao,
  estadoDaSincronizacao,
  sincronizar,
  type AvisoDeTela,
  type EstadoDaSincronizacao,
  type ResultadoSincronizacao,
} from "../services/sincronizacaoService";
import { ALVO_TOQUE, cores, espaco, fonte } from "../theme/tema";
import appConfig from "../../app.json";

function iconeDaSincronizacao(estado: EstadoDaSincronizacao | null): NomeIcone {
  if (!estado || !estado.temConta) return "cloud-offline-outline";
  return estado.pendentes > 0 ? "cloud-upload-outline" : "cloud-done-outline";
}

// Com o aviso de sem internet na tela (US24), o resultado "sem internet"
// repetiria a mesma frase e sobraria quando a rede voltasse. Sem esse aviso,
// o resultado aparece: é a única resposta ao toque.
function avisoParaMostrar(r: ResultadoSincronizacao, avisoNaTela: boolean): AvisoDeTela | null {
  return r.situacao === "sem-rede" && avisoNaTela ? null : avisoDoResultado(r);
}

function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const primeira = partes[0]?.charAt(0) ?? "";
  const ultima = partes.length > 1 ? partes[partes.length - 1].charAt(0) : "";
  return (primeira + ultima).toUpperCase();
}

export default function AjustesScreen({ navigation }: TelaAjustes<"AjustesInicio">) {
  const { sair } = useSessao();
  const usuario = sessaoAtual();
  const [estado, setEstado] = useState<EstadoDaSincronizacao | null>(null);
  const [falhaEstado, setFalhaEstado] = useState(false);
  // "Sincronizando..." no botão: vale para o toque e para a sincronização
  // que o app dispara sozinho (US25). A referência guarda o mesmo valor para
  // o aviso de fim saber se a tela mostrou o começo.
  const [sincronizando, setSincronizando] = useState(false);
  const mostrouAndamento = useRef(false);
  const marcarAndamento = useCallback((valor: boolean) => {
    mostrouAndamento.current = valor;
    setSincronizando(valor);
  }, []);
  const [resultado, setResultado] = useState<AvisoDeTela | null>(null);
  const semInternet = useSemInternet();
  // o mesmo valor, para os avisos de sincronização lerem o do momento
  const semInternetAgora = useRef(semInternet);
  semInternetAgora.current = semInternet;
  // avisos (R8b, US14): null enquanto lê a preferência
  const [notificacoes, setNotificacoes] = useState<boolean | null>(null);
  const [mudandoNotificacoes, setMudandoNotificacoes] = useState(false);
  const [prazo, setPrazo] = useState<PrazoVencimento>(DIAS_ALERTA_VENCIMENTO);
  const [avisoAvisos, setAvisoAvisos] = useState<AvisoDeTela | null>(null);

  const carregarEstado = useCallback(() => {
    estadoDaSincronizacao()
      .then((e) => {
        setEstado(e);
        setFalhaEstado(false);
        // a tela pode abrir com uma sincronização já rodando; sem conta no
        // servidor não há botão nem envio para mostrar
        marcarAndamento(e.emAndamento && e.temConta);
      })
      .catch(() => setFalhaEstado(true));
    Promise.all([notificacoesLigadas(), prazoVencimento()])
      .then(([ligadas, dias]) => {
        setNotificacoes(ligadas);
        setPrazo(dias);
      })
      .catch(() => setNotificacoes(false));
  }, [marcarAndamento]);

  // Ligar pede a permissão do Android na primeira vez; negada, o
  // interruptor volta e o aviso explica onde liberar.
  async function alternarNotificacoes(ligar: boolean) {
    setMudandoNotificacoes(true);
    setAvisoAvisos(null);
    try {
      if (ligar) {
        const permitido = await ligarNotificacoes();
        setNotificacoes(permitido);
        if (!permitido) {
          setAvisoAvisos({
            tipo: "atencao",
            texto:
              "O Android não permitiu as notificações do StockEasy. Para ligar, libere em " +
              "Configurações, Apps, StockEasy, Notificações.",
          });
        }
      } else {
        await desligarNotificacoes();
        setNotificacoes(false);
      }
    } catch {
      setAvisoAvisos({ tipo: "erro", texto: "Não foi possível mudar as notificações. Tente de novo." });
    } finally {
      setMudandoNotificacoes(false);
    }
  }

  async function escolherPrazo(dias: PrazoVencimento) {
    setPrazo(dias);
    try {
      await gravarPrazoVencimento(dias);
      semEsperar(atualizarResumoDiario());
    } catch {
      setAvisoAvisos({ tipo: "erro", texto: "Não foi possível salvar o prazo. Tente de novo." });
    }
  }

  // recarrega ao abrir a aba e acompanha o começo e o fim de cada
  // sincronização, inclusive a disparada sozinha. O resultado aparece quando
  // a tela mostrou "Sincronizando..." ou quando já havia um aviso, que passa
  // a mostrar o mais novo: senão "Sem internet agora" ficaria ao lado de
  // "Tudo enviado". O leitor de tela ouve o começo e o fim.
  useFocusEffect(
    useCallback(() => {
      carregarEstado();
      const pararInicio = aoComecarSincronizacao(() => {
        marcarAndamento(true);
        // o resultado anterior sai: o novo chega no fim
        setResultado(null);
        AccessibilityInfo.announceForAccessibility("Sincronizando");
      });
      const pararFim = aoTerminarSincronizacao((r) => {
        const mostrou = mostrouAndamento.current;
        marcarAndamento(false);
        setResultado((atual) =>
          mostrou || atual ? avisoParaMostrar(r, semInternetAgora.current) : null,
        );
        if (mostrou) AccessibilityInfo.announceForAccessibility(avisoDoResultado(r).texto);
        carregarEstado();
      });
      return () => {
        pararInicio();
        pararFim();
        // ao sair da tela o resultado sai junto; na volta vale a frase do
        // cartão, que é sempre a do momento
        setResultado(null);
      };
    }, [carregarEstado, marcarAndamento]),
  );

  // o botão muda na hora do toque. O fim também é gravado aqui, para valer
  // mesmo se a pessoa saiu da aba e a tela deixou de acompanhar.
  async function sincronizarAgora() {
    marcarAndamento(true);
    setResultado(null);
    const r = await sincronizar();
    marcarAndamento(false);
    setResultado(avisoParaMostrar(r, semInternetAgora.current));
  }

  function confirmarSaida() {
    Alert.alert(
      "Sair da conta",
      "Os registros ainda não sincronizados continuam salvos neste aparelho.",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Sair", style: "destructive", onPress: sair },
      ],
    );
  }

  const perfil =
    usuario?.tipoPerfil === "PROPRIETARIO" ? "Proprietário" : "Operador";

  return (
    <ScrollView style={e.tela} contentContainerStyle={e.conteudo}>
      <Cartao estilo={e.perfil}>
        <View style={e.avatar} accessibilityElementsHidden importantForAccessibility="no">
          <Text style={e.avatarTexto}>{iniciais(usuario?.nome ?? "?")}</Text>
        </View>
        <View style={{ flex: 1 }} accessible>
          <Text style={e.nome}>{usuario?.nome}</Text>
          <Text style={e.meta}>
            {perfil} · {usuario?.email}
          </Text>
        </View>
      </Cartao>
      <Text style={e.ajuda}>
        O proprietário tem acesso completo. O operador não vê preço de custo,
        margem nem valor do estoque.
      </Text>

      <Cartao estilo={e.grupo}>
        <Linha
          icone="business-outline"
          titulo="Gerenciar fornecedores"
          onPress={() => navigation.navigate("Fornecedores")}
          ultima
        />
      </Cartao>

      <Cartao estilo={e.grupo}>
        <Linha
          icone={iconeDaSincronizacao(estado)}
          titulo="Sincronização"
          descricao={
            falhaEstado
              ? "Não foi possível verificar a sincronização deste aparelho."
              : estado === null
                ? "Verificando..."
                : descricaoDaSincronizacao(estado)
          }
          ultima
        />
        {/* sem conta no servidor não há para onde enviar: a frase explica */}
        {estado?.temConta && (
          <Botao
            titulo="Sincronizar agora"
            textoCarregando="Sincronizando..."
            variante="texto"
            icone="sync-outline"
            carregando={sincronizando}
            onPress={sincronizarAgora}
            estilo={e.botaoNoCartao}
          />
        )}
      </Cartao>
      {/* sem internet, o aviso da situação toma o lugar do resultado: os
          dois juntos diriam a mesma coisa */}
      {semInternet ? (
        <Aviso tipo="info" texto={avisoSemInternet(estado?.temConta === true).texto} />
      ) : (
        resultado && <Aviso tipo={resultado.tipo} texto={resultado.texto} />
      )}

      <Cartao estilo={e.grupo}>
        {/* a linha inteira liga e desliga, com área de toque de 48 dp */}
        <Pressable
          onPress={() => alternarNotificacoes(!notificacoes)}
          disabled={notificacoes === null || mudandoNotificacoes}
          accessibilityRole="switch"
          accessibilityLabel="Notificações"
          accessibilityHint="Avisa estoque crítico na hora e, às 9h, os produtos perto do vencimento"
          accessibilityState={{
            checked: notificacoes === true,
            disabled: notificacoes === null || mudandoNotificacoes,
          }}
          style={({ pressed }) => [e.linha, { borderBottomWidth: 0 }, pressed && { opacity: 0.6 }]}
        >
          <Ionicons
            name={notificacoes ? "notifications-outline" : "notifications-off-outline"}
            size={22}
            color={cores.azulProfundo}
          />
          <View style={{ flex: 1 }}>
            <Text style={e.linhaTitulo}>Notificações</Text>
            <Text style={e.meta}>
              Avisa estoque crítico na hora e, às 9h, os produtos perto do vencimento, mesmo com o
              app fechado.
            </Text>
          </View>
          <Switch
            value={notificacoes === true}
            onValueChange={alternarNotificacoes}
            disabled={notificacoes === null || mudandoNotificacoes}
            trackColor={{ false: cores.bordaCampo, true: cores.azulProfundo }}
            thumbColor={cores.fundo}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
        </Pressable>
        <Text style={e.subtitulo}>Prazo do alerta de vencimento</Text>
        <Segmentado
          opcoes={PRAZOS_VENCIMENTO.map((d) => ({ valor: String(d), rotulo: `${d} dias` }))}
          valor={String(prazo)}
          onChange={(v) => escolherPrazo(Number(v) as PrazoVencimento)}
        />
      </Cartao>
      {avisoAvisos && <Aviso tipo={avisoAvisos.tipo} texto={avisoAvisos.texto} />}

      <Cartao estilo={e.grupo}>
        <Linha
          icone="information-circle-outline"
          titulo="Versão do aplicativo"
          descricao={appConfig.expo.version}
          ultima
        />
      </Cartao>

      {/* sozinho no fim, com espaço, para ninguém sair da conta sem querer */}
      <Botao
        titulo="Sair"
        variante="perigo"
        icone="log-out-outline"
        onPress={confirmarSaida}
        estilo={{ marginTop: espaco.xl }}
      />
    </ScrollView>
  );
}

function Linha({
  icone,
  titulo,
  descricao,
  onPress,
  ultima = false,
}: {
  icone: NomeIcone;
  titulo: string;
  descricao?: string;
  onPress?: () => void;
  ultima?: boolean;
}) {
  const conteudo = (
    <>
      <Ionicons name={icone} size={22} color={cores.azulProfundo} />
      <View style={{ flex: 1 }}>
        <Text style={e.linhaTitulo}>{titulo}</Text>
        {!!descricao && <Text style={e.meta}>{descricao}</Text>}
      </View>
      {onPress && (
        <Ionicons name="chevron-forward" size={20} color={cores.textoSuave} />
      )}
    </>
  );

  const estilo = [e.linha, ultima && { borderBottomWidth: 0 }];

  if (!onPress) {
    return (
      <View style={estilo} accessible>
        {conteudo}
      </View>
    );
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [...estilo, pressed && { opacity: 0.6 }]}
    >
      {conteudo}
    </Pressable>
  );
}

const e = StyleSheet.create({
  tela: estiloTela.tela,
  conteudo: estiloTela.conteudo,
  perfil: { flexDirection: "row", alignItems: "center", gap: espaco.md - 2 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: cores.fundo,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarTexto: { color: cores.azulProfundo, fontWeight: "800", fontSize: 16 },
  nome: { fontSize: fonte.corpo + 1, fontWeight: "700", color: cores.texto },
  meta: { fontSize: fonte.legenda, color: cores.textoSuave, marginTop: 2 },
  ajuda: {
    fontSize: fonte.legenda - 1,
    color: cores.textoSuave,
    marginBottom: espaco.md,
    paddingHorizontal: 2,
  },
  grupo: { paddingVertical: 0 },
  botaoNoCartao: { marginBottom: espaco.md },
  subtitulo: {
    fontSize: fonte.legenda,
    color: cores.textoSuave,
    marginBottom: espaco.sm,
  },
  linha: {
    minHeight: ALVO_TOQUE + 8,
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.md - 2,
    paddingVertical: espaco.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: cores.borda,
  },
  linhaTitulo: { fontSize: fonte.corpo, color: cores.texto, fontWeight: "500" },
});
