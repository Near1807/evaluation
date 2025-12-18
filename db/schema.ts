import { boolean, pgTable, text, uuid, integer } from "drizzle-orm/pg-core";

export const Reservations = pgTable("Reservations", {
  id: uuid().defaultRandom().primaryKey(),
  name: text().notNull(),
  phone: text().notNull(),
  pers: integer().notNull(),
  date: text().notNull(),
});
