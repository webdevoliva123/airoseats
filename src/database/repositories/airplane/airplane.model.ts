
import {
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
});

export default airplaneTable