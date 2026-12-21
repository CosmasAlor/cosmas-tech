-- AlterEnum
ALTER TYPE "HostingQuoteStatus" ADD VALUE 'EXPIRED';

-- AlterTable
ALTER TABLE "HostingQuote" ADD COLUMN     "expiresAt" TIMESTAMP(3);
