// Confirmação mostrada na tela para onde a pessoa volta depois de salvar
// ("Produto cadastrado com sucesso"). O texto chega como parâmetro da rota.

import { useCallback, useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

/**
 * Devolve o texto a mostrar num `Aviso` de sucesso, ou null.
 *
 * `aviso` é o parâmetro da rota; `limpar` tira esse parâmetro, para o mesmo
 * texto poder chegar de novo numa próxima volta. O aviso é anunciado ao
 * leitor de tela e some quando a pessoa sai da tela.
 */
export function useAvisoDeRetorno(aviso: string | undefined, limpar: () => void): string | null {
  const [texto, setTexto] = useState<string | null>(null);

  useEffect(() => {
    if (!aviso) return;
    setTexto(aviso);
    AccessibilityInfo.announceForAccessibility(aviso);
    limpar();
    // `limpar` muda a cada desenho da tela; o que dispara é o texto novo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aviso]);

  useFocusEffect(useCallback(() => () => setTexto(null), []));

  return texto;
}
