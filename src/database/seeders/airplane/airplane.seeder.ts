import { sql } from "drizzle-orm";

const { DBConnection } = require("../../../configs");
const { models } = require("../../index");

const airplaneSeeders = async () => {
    console.log("Starting Seed Airplane Data...");

    // Clear existing airplane records
    await DBConnection.db.execute(
        sql`TRUNCATE TABLE airplanes RESTART IDENTITY CASCADE`
    );

    // Reset custom sequence
    await DBConnection.db.execute(
        sql`ALTER SEQUENCE airplane_id_seq RESTART WITH 1`
    );

    const modelNumbers = [
        "BOEING-737",
        "BOEING-747",
        "BOEING-777",
        "AIRBUS-A320",
        "AIRBUS-A330",
        "AIRBUS-A350",
        "AIRBUS-A380",
    ];

    const capacities = [100, 150, 180, 220, 250, 300, 350, 400];

    for (let i = 0; i < 10; i++) {
        await DBConnection.db.insert(models.airplaneTable).values({
            model_number: modelNumbers[i % modelNumbers.length],
            capacity: capacities[i % capacities.length],
        });
    }

    console.log("Airplane Data Seeding Completed...");
};

module.exports = airplaneSeeders;