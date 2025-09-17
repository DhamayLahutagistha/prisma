/*
  Warnings:

  - You are about to drop the `_posttouser` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `_posttouser` DROP FOREIGN KEY `_PostToUser_A_fkey`;

-- DropForeignKey
ALTER TABLE `_posttouser` DROP FOREIGN KEY `_PostToUser_B_fkey`;

-- DropTable
DROP TABLE `_posttouser`;
