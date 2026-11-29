import { ErroHttp } from "../../errors/ErroHttp.js";
import { prisma } from "../../lib/prisma.js";
import { hoje, paraData, paraDia, somarDias } from "../../utils/datas.js";
import { montarIntervalos, PERIODOS } from "./periodo.js";

type Linha = { metaId: string; dia: string; centavos: number; quantidade: number };

// O banco já soma por meta e por dia; aqui só agrupamos os dias nas barras.
// Soma em centavos (inteiros) para 0,1 + 0,2 não virar 0,30000000000000004.
const total = (linhas: Linha[]) => linhas.reduce((soma, l) => soma + l.centavos, 0) / 100;
const contar = (linhas: Linha[]) => linhas.reduce((soma, l) => soma + l.quantidade, 0);
const entre = (linhas: Linha[], inicio: string, fim: string) => linhas.filter((l) => l.dia >= inicio && l.dia <= fim);

export async function gerarRelatorio(usuarioId: string, periodo: unknown = "30") {
  const dias = Number(periodo);
  const tamanho = PERIODOS[dias];
  if (!tamanho) throw new ErroHttp(400, `O período deve ser ${Object.keys(PERIODOS).join(", ")} dias.`);

  const fim = hoje();
  const inicio = somarDias(fim, 1 - dias);
  const inicioAnterior = somarDias(inicio, -dias);
  const fimAnterior = somarDias(inicio, -1);

  const [metas, somas] = await Promise.all([
    prisma.meta.findMany({
      where: { usuarioId },
      orderBy: { criadoEm: "desc" },
      select: { id: true, nome: true, unidade: true, status: true },
    }),
    prisma.registro.groupBy({
      by: ["metaId", "data"],
      where: { meta: { usuarioId }, data: { gte: paraData(inicioAnterior), lte: paraData(fim) } },
      _sum: { valor: true },
      _count: true,
    }),
  ]);

  const linhas: Linha[] = somas.map((s) => ({
    metaId: s.metaId,
    dia: paraDia(s.data),
    centavos: Math.round(Number(s._sum.valor ?? 0) * 100),
    quantidade: s._count,
  }));
  const atuais = entre(linhas, inicio, fim);
  const anteriores = entre(linhas, inicioAnterior, fimAnterior);
  const intervalos = montarIntervalos(fim, dias, tamanho);
  const diasDistintos = (lista: Linha[]) => new Set(lista.map((l) => l.dia)).size;

  return {
    dias,
    inicio,
    fim,
    registros: { atual: contar(atuais), anterior: contar(anteriores) },
    diasComRegistro: { atual: diasDistintos(atuais), anterior: diasDistintos(anteriores) },
    serieRegistros: intervalos.map((i) => ({ ...i, valor: contar(entre(atuais, i.inicio, i.fim)) })),
    // Unidades diferentes (km, horas) não se somam: cada meta tem a sua série.
    metas: metas
      .map((meta) => {
        const daMeta = atuais.filter((l) => l.metaId === meta.id);
        return {
          ...meta,
          total: total(daMeta),
          totalAnterior: total(anteriores.filter((l) => l.metaId === meta.id)),
          serie: intervalos.map((i) => ({ ...i, valor: total(entre(daMeta, i.inicio, i.fim)) })),
        };
      })
      .filter((meta) => meta.total > 0 || meta.totalAnterior > 0),
  };
}
