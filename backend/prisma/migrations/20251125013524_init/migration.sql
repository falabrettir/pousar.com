-- CreateTable
CREATE TABLE "viajantes" (
    "id" TEXT NOT NULL,
    "cpf" TEXT NOT NULL,
    "nomeCompleto" TEXT NOT NULL,
    "dataNascimento" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "dataCadastro" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "viajantes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "passagens" (
    "id" TEXT NOT NULL,
    "vooId" TEXT NOT NULL,
    "viajantId" TEXT NOT NULL,
    "numeroAssento" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Confirmada',
    "dataCompra" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "classeViagem" TEXT NOT NULL,
    "bagagemInclusa" BOOLEAN NOT NULL DEFAULT true,
    "precoTotal" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "passagens_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "viajantes_cpf_key" ON "viajantes"("cpf");

-- CreateIndex
CREATE UNIQUE INDEX "viajantes_email_key" ON "viajantes"("email");

-- AddForeignKey
ALTER TABLE "passagens" ADD CONSTRAINT "passagens_viajantId_fkey" FOREIGN KEY ("viajantId") REFERENCES "viajantes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
