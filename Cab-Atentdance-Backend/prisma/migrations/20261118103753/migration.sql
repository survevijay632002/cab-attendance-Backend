/*
  Warnings:

  - You are about to drop the column `isDelected` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `user` DROP COLUMN `isDelected`,
    ADD COLUMN `isDeleted` BOOLEAN NOT NULL DEFAULT false;
