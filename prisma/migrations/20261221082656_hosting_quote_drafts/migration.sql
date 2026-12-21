-- CreateEnum
CREATE TYPE "HostingQuoteBilling" AS ENUM ('ONE_TIME', 'MONTHLY');

-- CreateEnum
CREATE TYPE "HostingQuoteStatus" AS ENUM ('SENT', 'ACCEPTED', 'DECLINED', 'CANCELLED');

-- AlterEnum
ALTER TYPE "OrderStatus" ADD VALUE 'DRAFT';

-- CreateTable
CREATE TABLE "HostingQuote" (
    "id" TEXT NOT NULL,
    "ticketId" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "amount" DECIMAL(12,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL,
    "billingType" "HostingQuoteBilling" NOT NULL,
    "status" "HostingQuoteStatus" NOT NULL DEFAULT 'SENT',
    "orderId" TEXT,
    "acceptedAt" TIMESTAMP(3),
    "declinedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HostingQuote_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "HostingQuote_orderId_key" ON "HostingQuote"("orderId");

-- CreateIndex
CREATE INDEX "HostingQuote_ticketId_status_idx" ON "HostingQuote"("ticketId", "status");

-- CreateIndex
CREATE INDEX "HostingQuote_customerId_status_idx" ON "HostingQuote"("customerId", "status");

-- AddForeignKey
ALTER TABLE "HostingQuote" ADD CONSTRAINT "HostingQuote_ticketId_fkey" FOREIGN KEY ("ticketId") REFERENCES "SupportTicket"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HostingQuote" ADD CONSTRAINT "HostingQuote_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HostingQuote" ADD CONSTRAINT "HostingQuote_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HostingQuote" ADD CONSTRAINT "HostingQuote_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE SET NULL ON UPDATE CASCADE;
