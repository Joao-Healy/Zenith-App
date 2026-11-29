// Regras de negócio configuráveis, num lugar só.

// RN-002: bloqueio de login.
export const MAXIMO_TENTATIVAS_LOGIN = 5;
// Suposição a confirmar: a duração do bloqueio não foi definida no projeto.
export const MINUTOS_DE_BLOQUEIO = 15;

export const VALIDADE_SESSAO = "1h";
export const MINUTOS_VALIDADE_REDEFINICAO = 30;

export const SALT_ROUNDS = 10;
export const TAMANHO_MINIMO_SENHA = 8;
// O bcrypt ignora o que passa de 72 bytes; recusar é melhor que truncar em silêncio.
export const TAMANHO_MAXIMO_SENHA_BYTES = 72;

// RN-003. Suposição a confirmar: o limite não foi definido no projeto. PRO não tem limite.
export const LIMITE_METAS_ATIVAS_GRATUITO = 5;

// Suposição: "hoje" é o dia no horário de Brasília (datas de registro, streak, 7/30 dias).
export const FUSO_HORARIO = "America/Sao_Paulo";
