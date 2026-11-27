// Conferência de internet antes de falar com a retaguarda. Sem rede, o app
// segue pelo caminho local, como sempre funcionou (RF37).

import * as Network from "expo-network";

// isInternetReachable pode vir indefinido logo depois de a rede voltar; só um
// "false" explícito conta como sem internet
function conectado(estado: Network.NetworkState): boolean {
  return estado.isConnected === true && estado.isInternetReachable !== false;
}

export async function temInternet(): Promise<boolean> {
  try {
    return conectado(await Network.getNetworkStateAsync());
  } catch {
    return false;
  }
}

/**
 * Avisa quando a rede volta, para a sincronização tentar na hora. O Android
 * avisa também a cada mudança de sinal com a rede ligada, várias vezes por
 * minuto: só a passagem de "sem internet" para "com internet" conta.
 */
export function aoVoltarARede(acao: () => void): () => void {
  // null: ainda não se sabe como a rede estava ao começar a ouvir
  let estava: boolean | null = null;
  void temInternet().then((tem) => {
    if (estava === null) estava = tem;
  });
  const assinatura = Network.addNetworkStateListener((estado) => {
    const agora = conectado(estado);
    if (agora && estava === false) acao();
    estava = agora;
  });
  return () => assinatura.remove();
}

/**
 * Para as telas (US24): verdadeiro quando o aparelho informa que está sem
 * internet, e muda sozinho quando a rede cai ou volta. Antes da primeira
 * leitura vale "com internet", para o aviso não piscar na abertura.
 */
export function useSemInternet(): boolean {
  const estado = Network.useNetworkState();
  return estado.isConnected !== undefined && !conectado(estado);
}
