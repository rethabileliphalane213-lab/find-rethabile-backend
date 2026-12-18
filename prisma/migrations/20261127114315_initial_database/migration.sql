-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(255) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "game" (
    "id" SERIAL NOT NULL,
    "imagePath" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "coordinates" TEXT NOT NULL,

    CONSTRAINT "game_pkey" PRIMARY KEY ("id")
);
