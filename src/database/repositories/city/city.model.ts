import { sql } from "drizzle-orm";
import { check, pgSequence, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const city_id_seq = pgSequence("city_id_seq",{
    startWith : 1,
    increment : 1
})

const cityTabel = pgTable("cities", {
    id: varchar("id", { length: 30 })
    .primaryKey()
    .default(
        sql`'CTY_ID_' || LPAD(nextval('city_id_seq')::text, 3, '0')`
    ),
    name : varchar("name", {length : 255}).notNull().unique(),
    code : varchar("code", {length : 5}).notNull().unique(),
    created_at : timestamp("created_at",{
        withTimezone : true
    }).defaultNow().notNull(),
    last_modified : timestamp("last_modified",{
        withTimezone : true
    }).defaultNow().notNull(),
},
(table) => [
    check(
        "city_name_length_check",
        sql`char_length(${table.name}) >= 2`
    ),
    check(
        "city_code_length_check",
        sql`char_length(${table.code}) >= 2 and char_length(${table.code}) <=5`
    )
])

export default cityTabel