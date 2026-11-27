// Substituto do expo-network para os testes. Começa sem rede, para os testes
// que já existiam seguirem pelo caminho local; o teste que precisa de rede
// liga com definirRedeParaTeste(true).

let estado = { isConnected: false, isInternetReachable: false };

export async function getNetworkStateAsync() {
  return { ...estado };
}

const ouvintes = new Set();

export function addNetworkStateListener(ouvinte) {
  ouvintes.add(ouvinte);
  return {
    remove() {
      ouvintes.delete(ouvinte);
    },
  };
}

export function definirRedeParaTeste(conectado) {
  estado = { isConnected: conectado, isInternetReachable: conectado };
}

/** Muda a rede e avisa quem está ouvindo, como o Android faz. */
export function avisarRedeParaTeste(conectado) {
  definirRedeParaTeste(conectado);
  for (const ouvinte of ouvintes) ouvinte({ ...estado });
}
