import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const preRegistrations2027Table = pgTable("pre_registrations_2027", {
  id: serial("id").primaryKey(),
  full_name: text("full_name").notNull(),
  email: text("email").notNull().unique(),
  mobile_number: text("mobile_number").notNull(),
  registrant_type: text("registrant_type").notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const insertPreRegistration2027Schema = createInsertSchema(
  preRegistrations2027Table,
).omit({
  id: true,
  created_at: true,
});

export type InsertPreRegistration2027 = z.infer<
  typeof insertPreRegistration2027Schema
>;
export type PreRegistration2027 =
  typeof preRegistrations2027Table.$inferSelect;