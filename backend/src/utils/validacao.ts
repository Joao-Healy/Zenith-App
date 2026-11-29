import { TAMANHO_MAXIMO_SENHA_BYTES, TAMANHO_MINIMO_SENHA } from "../config/regras.js";
import { ErroHttp } from "../errors/ErroHttp.js";

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ehTextoNaoVazio(valor: unknown): valor is string {
  return typeof valor === "string" && valor.trim().length > 0;
}

export function ehEmailValido(valor: unknown): valor is string {
  return typeof valor === "string" && REGEX_EMAIL.test(valor.trim());
}

export function normalizarEmail(email: string): string {
  return email.trim().toLowerCase();
}

// Mesma regra no cadastro e na redefinição de senha.
export function validarSenha(senha: unknown): string {
  if (typeof senha !== "string" || senha.length < TAMANHO_MINIMO_SENHA) {
    throw new ErroHttp(400, `A senha precisa ter ao menos ${TAMANHO_MINIMO_SENHA} caracteres.`);
  }
  if (Buffer.byteLength(senha) > TAMANHO_MAXIMO_SENHA_BYTES) {
    throw new ErroHttp(400, "A senha é longa demais.");
  }
  return senha;
}
