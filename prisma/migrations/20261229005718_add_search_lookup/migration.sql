-- CreateEnum
CREATE TYPE "SearchLookupKind" AS ENUM ('exact', 'token', 'prefix');

-- CreateTable
CREATE TABLE "search_lookup" (
    "kind" "SearchLookupKind" NOT NULL,
    "key" TEXT NOT NULL,
    "playerIds" TEXT[],

    CONSTRAINT "search_lookup_pkey" PRIMARY KEY ("kind","key")
);
