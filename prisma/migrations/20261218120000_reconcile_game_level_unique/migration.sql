-- Prisma's schema declares game.level as unique, but the live table lacked
-- the corresponding unique index required by Prisma upsert.
CREATE UNIQUE INDEX "game_level_key" ON "game"("level");
