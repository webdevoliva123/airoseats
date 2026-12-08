
import { sql } from "drizzle-orm";
import {
    check,
    integer,
    pgTable,
    timestamp,
    uuid,
    varchar,
} from "drizzle-orm/pg-core";

 const airplaneTable = pgTable("airplane", {
    id: uuid("id").primaryKey().defaultRandom(),

    model_number: varchar("model_number", {
        length: 255,
    }).notNull(),

    capacity: integer("capacity").notNull(),

    created_at: timestamp("created_at", {
        withTimezone: true,
    }).defaultNow().notNull(),

    last_modified: timestamp("last_modified", {
        withTimezone: true,
    }).defaultNow().notNull(),
},
(table) => [
    check(
        "airplane_model_number_length_check",
        sql`char_length(${table.model_number}) >= 2`
    ),
    check(
        "airplane_capacity_check",
        sql`${table.capacity} > 0 AND ${table.capacity} <= 500`
    )
]);

export default airplaneTable