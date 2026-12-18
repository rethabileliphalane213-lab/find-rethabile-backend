
import prisma from "./db.js";

const levels = [
    {
        level: 1,
        x_cordinates: 24,
        y_cordinates: 68,
        width: 5
    },
    {
        level: 2,
        x_cordinates: 46,
        y_cordinates: 37,
        width: 4
    },
    {
        level: 3,
        x_cordinates: 60,
        y_cordinates: 70,
        width: 5
    },
     {
        level: 4,
        x_cordinates: 10,
        y_cordinates: 65,
        width: 4
    },
     {
        level: 5,
        x_cordinates: 45,
        y_cordinates: 50,
        width: 4
    },
    {
        level: 6,
        x_cordinates: 50,
        y_cordinates: 84,
        width: 4
    },
    {
        level: 7,
        x_cordinates: 89,
        y_cordinates: 50,
        width: 4
    }
];

async function main() {
    for (const level of levels) {
        await prisma.game.upsert({
            where: {
                level: level.level
            },
            update: {
                x_cordinates: level.x_cordinates,
                y_cordinates: level.y_cordinates,
                width: level.width
            },
            create: level
        });
    }

    console.log("Game levels seeded successfully!");
}

main()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
