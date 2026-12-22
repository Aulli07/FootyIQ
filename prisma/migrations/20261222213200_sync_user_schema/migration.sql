-- AlterTable
ALTER TABLE "public"."user"
ADD COLUMN     "bio" TEXT,
ADD COLUMN     "nationality" TEXT,
ADD COLUMN     "verified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "role" TEXT NOT NULL DEFAULT 'user';

-- AlterTable
ALTER TABLE "public"."user"
ALTER COLUMN "username" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "user_phoneNo_key" ON "public"."user"("phoneNo");
