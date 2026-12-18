/*
  Warnings:

  - You are about to drop the column `coordinates` on the `game` table. All the data in the column will be lost.
  - Added the required column `width` to the `game` table without a default value. This is not possible if the table is not empty.
  - Added the required column `x_cordinates` to the `game` table without a default value. This is not possible if the table is not empty.
  - Added the required column `y_cordinates` to the `game` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `level` on the `game` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "game" DROP COLUMN "coordinates",
ADD COLUMN     "width" INTEGER NOT NULL,
ADD COLUMN     "x_cordinates" INTEGER NOT NULL,
ADD COLUMN     "y_cordinates" INTEGER NOT NULL,
DROP COLUMN "level",
ADD COLUMN     "level" INTEGER NOT NULL;
