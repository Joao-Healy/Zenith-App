import { somarDias } from "../../utils/datas.js";

// "Dias seguidos com registro": um dado de consistência, não um prêmio.
// Suposição: se hoje ainda não tem registro, a sequência que vai até ontem continua valendo.
// "dias" vem sem repetição, do mais recente para o mais antigo.
export function contarDiasSeguidos(dias: string[], hoje: string): number {
  let esperado = dias[0] === hoje ? hoje : somarDias(hoje, -1);
  let total = 0;
  for (const dia of dias) {
    if (dia !== esperado) break;
    total++;
    esperado = somarDias(esperado, -1);
  }
  return total;
}
