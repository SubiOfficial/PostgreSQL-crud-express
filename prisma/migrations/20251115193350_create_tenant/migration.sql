/*
  Warnings:

  - You are about to drop the column `contact` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Tenant` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Tenant` table. All the data in the column will be lost.
  - Added the required column `rentAmount` to the `Tenant` table without a default value. This is not possible if the table is not empty.
  - Made the column `unit` on table `Tenant` required. This step will fail if there are existing NULL values in that column.
  - Made the column `phone` on table `Tenant` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Tenant" DROP COLUMN "contact",
DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "address" TEXT,
ADD COLUMN     "contactPerson" TEXT,
ADD COLUMN     "rentAmount" INTEGER NOT NULL,
ALTER COLUMN "unit" SET NOT NULL,
ALTER COLUMN "phone" SET NOT NULL;
