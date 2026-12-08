const ariplaneSeeder = require("./airplane/airplane.seeder")


const runSeeder = async () => {
    console.log("Starting Seeding....")

    const seeders : {name : string, run : () => void}[] = [
        {name : "airplane", run : ariplaneSeeder}
    ]

    const results = await Promise.allSettled(
        seeders.map((seeder) => seeder.run() )
    )

    let hasErrors = false;

    results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          console.log(`${seeders[index].name} Seeder Completed`);
        } else {
          hasErrors = true;
          console.error(
            `${seeders[index].name} Seeder Failed:`,
            result.reason
          );
        }
      });

      console.log("Seeding process finished.");
}

runSeeder()