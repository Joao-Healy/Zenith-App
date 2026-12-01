// Datas de calendário ("2026-11-29"), sem hora: um registro de ontem é de ontem em qualquer lugar.
import { FUSO_HORARIO } from "../config/regras.js";
import { ErroHttp } from "../errors/ErroHttp.js";

// "en-CA" formata como AAAA-MM-DD.
export const hoje = () => new Intl.DateTimeFormat("en-CA", { timeZone: FUSO_HORARIO }).format(new Date());

export const paraData = (dia: string) => new Date(`${dia}T00:00:00Z`);
export const paraDia = (data: Date) => data.toISOString().slice(0, 10);

export function somarDias(dia: string, dias: number): string {
  const data = paraData(dia);
  data.setUTCDate(data.getUTCDate() + dias);
  return paraDia(data);
}

export function validarDia(valor: unknown, campo: string): string {
  if (typeof valor === "string" && /^\d{4}-\d{2}-\d{2}$/.test(valor) && valor >= "2000-01-01") {
    const data = paraData(valor);
    // Recusa datas que não existem, como 2026-02-30.
    if (!Number.isNaN(data.getTime()) && paraDia(data) === valor) return valor;
  }
  throw new ErroHttp(400, `Informe ${campo} no formato AAAA-MM-DD.`);
}
