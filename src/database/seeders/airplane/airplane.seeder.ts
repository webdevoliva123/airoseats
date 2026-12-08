import { sql } from "drizzle-orm"
const { DBConnection } = require("../../../configs")
const { models } = require("../../index")
const { seed } = require("drizzle-seed")


const airplaneSeeders = async () => {
    console.log("Starting Seed Airplane Data...")

    await DBConnection.db.execute(
        sql`TRUNCATE TABLE airplane RESTART IDENTITY CASCADE`
      );

    await seed(DBConnection.db, {
        airplaneTable: models.airplaneTable,
    }
        , {
            count: 10,
            seed: Math.floor(Math.random() * 1000000),
        }).refine((f: any) => ({
            airplaneTable: {
                count: 10,
                columns: {
                    model_number: f.valuesFromArray({
                        values: [
                            "BOEING-737",
                            "BOEING-747",
                            "BOEING-777",
                            "AIRBUS-A320",
                            "AIRBUS-A330",
                            "AIRBUS-A350",
                            "AIRBUS-A380",
                        ],
                    }),
                    capacity: f.valuesFromArray({
                        values: [100, 150, 180, 220, 250, 300, 350, 400],
                    }),
                }
            }
        }))

    console.log("Airplane Data Seeding Completed...")
}

module.exports = airplaneSeeders;