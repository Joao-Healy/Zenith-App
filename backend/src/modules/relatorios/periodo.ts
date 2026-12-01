import { somarDias } from "../../utils/datas.js";

// Períodos aceitos e o tamanho de cada barra do gráfico (em dias).
export const PERIODOS: Record<number, number> = { 7: 1, 30: 1, 90: 7 };

// Divide os últimos "dias" em intervalos. O corte é alinhado a hoje, então
// quando não divide certo é o intervalo mais antigo que fica menor.
export function montarIntervalos(hoje: string, dias: number, tamanho: number) {
  const inicio = somarDias(hoje, 1 - dias);
  const intervalos: { inicio: string; fim: string }[] = [];
  for (let fim = hoje; fim >= inicio; fim = somarDias(fim, -tamanho)) {
    const comeco = somarDias(fim, 1 - tamanho);
    intervalos.unshift({ inicio: comeco < inicio ? inicio : comeco, fim });
  }
  return intervalos;
}
