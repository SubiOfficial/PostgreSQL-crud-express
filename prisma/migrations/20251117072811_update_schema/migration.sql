/*
  Warnings:

  - You are about to drop the column `active` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `appId` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `bucketOrg` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `bucketToken` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `bucketUrl` on the `Tenant` table. All the data in the column will be lost.
  - Added the required column `phone` to the `Tenant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rentAmount` to the `Tenant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `unit` to the `Tenant` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Tenant" DROP COLUMN "active",
DROP COLUMN "appId",
DROP COLUMN "bucketOrg",
DROP COLUMN "bucketToken",
DROP COLUMN "bucketUrl",
ADD COLUMN     "address" TEXT,
ADD COLUMN     "contactPerson" TEXT,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "rentAmount" INTEGER NOT NULL,
ADD COLUMN     "unit" TEXT NOT NULL;
