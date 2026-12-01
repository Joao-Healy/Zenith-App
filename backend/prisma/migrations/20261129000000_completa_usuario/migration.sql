-- CreateEnum
CREATE TYPE "Plano" AS ENUM ('GRATUITO', 'PRO');

-- RENAME em vez de DROP + ADD, para não perder a data de cadastro de quem já existe.
ALTER TABLE "Usuario" RENAME COLUMN "createdAt" TO "criadoEm";

-- AlterTable
ALTER TABLE "Usuario" ADD COLUMN     "plano" "Plano" NOT NULL DEFAULT 'GRATUITO',
ADD COLUMN     "emailConfirmado" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "tentativasFalhas" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "bloqueadoAte" TIMESTAMP(3),
ADD COLUMN     "atualizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
