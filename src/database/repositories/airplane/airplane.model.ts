import { sql } from "drizzle-orm";
import {
    check,
    integer,
    pgSequence,
    pgTable,
    timestamp,
    varchar,
} from "drizzle-orm/pg-core";

export const airplaneIdSequence = pgSequence("airplane_id_seq", {
    startWith: 1,
    increment: 1,
});

const airplaneTable = pgTable(
    "airplanes",
    {
        id: varchar("id", { length: 30 })
            .primaryKey()
            .default(
                sql`'AIRP_ID_' || LPAD(nextval('airplane_id_seq')::text, 3, '0')`
            ),

        model_number: varchar("model_number", { length: 255 }).notNull(),

        capacity: integer("capacity").notNull(),

        created_at: timestamp("created_at", {
            withTimezone: true,
        }).defaultNow().notNull().unique(),

        last_modified: timestamp("last_modified", {
            withTimezone: true,
        }).defaultNow().notNull().unique(),
    },
    (table) => [
        check(
            "airplane_model_number_length_check",
            sql`char_length(${table.model_number}) >= 2`
        ),
        check(
            "airplane_capacity_check",
            sql`${table.capacity} > 0 AND ${table.capacity} <= 500`
        ),
    ]
);

export default airplaneTable;