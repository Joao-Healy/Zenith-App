-- Altera colunas CONVERTENDO os dados existentes (nada de apagar e recriar).
CREATE TYPE "Categoria" AS ENUM ('ESTUDOS', 'TREINO', 'TRABALHO', 'SAUDE', 'PRODUTIVIDADE', 'OUTRA');
CREATE TYPE "StatusMeta" AS ENUM ('ATIVA', 'CONCLUIDA', 'ARQUIVADA');

ALTER TABLE "Meta" RENAME COLUMN "createdAt" TO "criadoEm";

-- Categoria era texto livre: o que não for reconhecido vira OUTRA.
ALTER TABLE "Meta" ALTER COLUMN "categoria" TYPE "Categoria" USING (
  CASE lower(trim("categoria"))
    WHEN 'estudos' THEN 'ESTUDOS'
    WHEN 'estudo' THEN 'ESTUDOS'
    WHEN 'treino' THEN 'TREINO'
    WHEN 'trabalho' THEN 'TRABALHO'
    WHEN 'saude' THEN 'SAUDE'
    WHEN 'saúde' THEN 'SAUDE'
    WHEN 'produtividade' THEN 'PRODUTIVIDADE'
    ELSE 'OUTRA'
  END::"Categoria"
);

ALTER TABLE "Meta" ALTER COLUMN "valorAlvo" TYPE DECIMAL(12,2);

ALTER TABLE "Meta" ADD COLUMN "unidade" TEXT,
ADD COLUMN "prazo" DATE,
ADD COLUMN "status" "StatusMeta" NOT NULL DEFAULT 'ATIVA',
ADD COLUMN "atualizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
