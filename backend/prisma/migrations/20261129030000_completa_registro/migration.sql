-- Converte os dados existentes em vez de apagar as colunas.
ALTER TABLE "Registro" RENAME COLUMN "dataRegistro" TO "data";
ALTER TABLE "Registro" ALTER COLUMN "data" DROP DEFAULT;
-- A hora gravada (UTC) vira o dia no horário de Brasília.
ALTER TABLE "Registro" ALTER COLUMN "data" TYPE DATE USING (("data" AT TIME ZONE 'UTC') AT TIME ZONE 'America/Sao_Paulo')::date;
ALTER TABLE "Registro" ALTER COLUMN "valor" TYPE DECIMAL(12,2);
ALTER TABLE "Registro" ADD COLUMN "observacao" TEXT,
ADD COLUMN "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

DROP INDEX "Registro_metaId_idx";
CREATE INDEX "Registro_metaId_data_idx" ON "Registro"("metaId", "data");
