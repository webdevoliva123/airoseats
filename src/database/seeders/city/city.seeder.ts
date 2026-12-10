
import { sql } from "drizzle-orm";

const { DBConnection } = require("../../../configs");
const { models } = require("../../index");

const citySeeder = async () => {
    try {
        console.log("Starting India City Seeder...");

        // Development database reset only.
        // Do not run this destructive reset in production.
        await DBConnection.db.execute(
            sql`TRUNCATE TABLE cities RESTART IDENTITY`
        );

        await DBConnection.db.execute(
            sql`ALTER SEQUENCE city_id_seq RESTART WITH 1`
        );

        const cities = [
            // Andhra Pradesh
            { name: "Visakhapatnam", code: "VIZ" },
            { name: "Vijayawada", code: "VJA" },
            { name: "Tirupati", code: "TIR" },
            { name: "Rajahmundry", code: "RJY" },
            { name: "Kurnool", code: "KUR" },
            { name: "Kadapa", code: "KDP" },

            // Arunachal Pradesh
            { name: "Itanagar", code: "ITA" },
            { name: "Tezu", code: "TEZ" },

            // Assam
            { name: "Guwahati", code: "GUA" },
            { name: "Dibrugarh", code: "DIB" },
            { name: "Jorhat", code: "JOR" },
            { name: "Silchar", code: "SIL" },
            { name: "Lilabari", code: "LIL" },

            // Bihar
            { name: "Patna", code: "PAT" },
            { name: "Gaya", code: "GAY" },
            { name: "Darbhanga", code: "DBR" },

            // Chhattisgarh
            { name: "Raipur", code: "RAI" },
            { name: "Bilaspur", code: "BIL" },

            // Goa
            { name: "Panaji", code: "PAN" },
            { name: "Mopa", code: "MOP" },

            // Gujarat
            { name: "Ahmedabad", code: "AMD" },
            { name: "Surat", code: "SUR" },
            { name: "Vadodara", code: "VAD" },
            { name: "Rajkot", code: "RAJ" },
            { name: "Bhavnagar", code: "BHV" },
            { name: "Bhuj", code: "BHJ" },
            { name: "Jamnagar", code: "JAM" },
            { name: "Porbandar", code: "POR" },

            // Haryana
            { name: "Hisar", code: "HIS" },

            // Himachal Pradesh
            { name: "Shimla", code: "SHI" },
            { name: "Dharamshala", code: "DHA" },
            { name: "Kullu", code: "KUU" },

            // Jammu and Kashmir
            { name: "Srinagar", code: "SRI" },
            { name: "Jammu", code: "JMU" },

            // Ladakh
            { name: "Leh", code: "LEH" },

            // Jharkhand
            { name: "Ranchi", code: "RAN" },
            { name: "Deoghar", code: "DEO" },

            // Karnataka
            { name: "Bengaluru", code: "BEN" },
            { name: "Mangaluru", code: "MAN" },
            { name: "Mysuru", code: "MYS" },
            { name: "Hubballi", code: "HUB" },
            { name: "Belagavi", code: "BEL" },
            { name: "Kalaburagi", code: "KAL" },
            { name: "Shivamogga", code: "SVG" },

            // Kerala
            { name: "Kochi", code: "KOC" },
            { name: "Thiruvananthapuram", code: "TVM" },
            { name: "Kozhikode", code: "KOZ" },
            { name: "Kannur", code: "KNR" },

            // Madhya Pradesh
            { name: "Bhopal", code: "BHO" },
            { name: "Indore", code: "IDR" },
            { name: "Jabalpur", code: "JAB" },
            { name: "Gwalior", code: "GWL" },
            { name: "Khajuraho", code: "KHA" },

            // Maharashtra
            { name: "Mumbai", code: "MUM" },
            { name: "Navi Mumbai", code: "NVM" },
            { name: "Pune", code: "PUN" },
            { name: "Nagpur", code: "NAG" },
            { name: "Nashik", code: "NSK" },
            { name: "Shirdi", code: "SHD" },
            { name: "Kolhapur", code: "KOL" },
            { name: "Chhatrapati Sambhajinagar", code: "CSN" },
            { name: "Sindhudurg", code: "SDG" },
            { name: "Nanded", code: "NAN" },

            // Manipur
            { name: "Imphal", code: "IMP" },

            // Meghalaya
            { name: "Shillong", code: "SHL" },

            // Mizoram
            { name: "Aizawl", code: "AIZ" },

            // Nagaland
            { name: "Dimapur", code: "DIM" },

            // Odisha
            { name: "Bhubaneswar", code: "BBI" },
            { name: "Jharsuguda", code: "JHA" },
            { name: "Rourkela", code: "ROU" },

            // Puducherry
            { name: "Puducherry", code: "PUD" },

            // Punjab
            { name: "Amritsar", code: "ATQ" },
            { name: "Ludhiana", code: "LUH" },
            { name: "Bathinda", code: "BTD" },
            { name: "Pathankot", code: "PTH" },

            // Rajasthan
            { name: "Jaipur", code: "JAI" },
            { name: "Udaipur", code: "UDR" },
            { name: "Jodhpur", code: "JDH" },
            { name: "Jaisalmer", code: "JSA" },
            { name: "Bikaner", code: "BIK" },
            { name: "Kishangarh", code: "KSG" },

            // Sikkim
            { name: "Pakyong", code: "PAK" },

            // Tamil Nadu
            { name: "Chennai", code: "CHE" },
            { name: "Coimbatore", code: "CBE" },
            { name: "Madurai", code: "MDU" },
            { name: "Tiruchirappalli", code: "TRI" },
            { name: "Salem", code: "SLM" },
            { name: "Thoothukudi", code: "THO" },

            // Telangana
            { name: "Hyderabad", code: "HYD" },

            // Tripura
            { name: "Agartala", code: "AGA" },

            // Uttar Pradesh
            { name: "Lucknow", code: "LKO" },
            { name: "Varanasi", code: "VAR" },
            { name: "Gorakhpur", code: "GKP" },
            { name: "Prayagraj", code: "PRA" },
            { name: "Kanpur", code: "KNP" },
            { name: "Bareilly", code: "BRL" },
            { name: "Agra", code: "AGR" },
            { name: "Kushinagar", code: "KUS" },
            { name: "Ayodhya", code: "AYD" },

            // Uttarakhand
            { name: "Dehradun", code: "DED" },
            { name: "Pantnagar", code: "PNG" },

            // West Bengal
            { name: "Kolkata", code: "CCU" },
            { name: "Durgapur", code: "DUR" },
            { name: "Bagdogra", code: "BAG" },

            // Andaman and Nicobar Islands
            { name: "Port Blair", code: "PBL" },
        ];

        await DBConnection.db
            .insert(models.cityTabel)
            .values(cities);

        console.log("India City Seeder Completed!");
        console.log(`Total Cities Seeded: ${cities.length}`);

    } catch (error) {
        console.error("India City Seeder Failed:", error);
        throw error;
    }
};

module.exports = citySeeder;
