/*
  Warnings:

  - You are about to drop the column `address` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `contactPerson` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `rentAmount` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `unit` on the `Tenant` table. All the data in the column will be lost.
  - Added the required column `appId` to the `Tenant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bucketToken` to the `Tenant` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Tenant" DROP COLUMN "address",
DROP COLUMN "contactPerson",
DROP COLUMN "phone",
DROP COLUMN "rentAmount",
DROP COLUMN "unit",
ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "appId" TEXT NOT NULL,
ADD COLUMN     "bucketOrg" TEXT,
ADD COLUMN     "bucketToken" TEXT NOT NULL,
ADD COLUMN     "bucketUrl" TEXT;
