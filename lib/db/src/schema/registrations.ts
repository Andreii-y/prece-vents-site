import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const registrationsTable = pgTable("registrations", {
  id: serial("id").primaryKey(),
  edition: integer("edition").notNull().default(2026),
  company_name: text("company_name").notNull(),
  company_office_number: text("company_office_number").notNull(),
  company_address: text("company_address").notNull(),
  company_email: text("company_email").notNull(),
  industry: text("industry").notNull(),
  full_name: text("full_name").notNull(),
  job_title: text("job_title").notNull(),
  mobile_number: text("mobile_number").notNull(),
  email: text("email").notNull().unique(),
  registration_type: text("registration_type").notNull(), // sponsor | exhibitor | speaker | others
  registration_type_other: text("registration_type_other"),
  promo_code: text("promo_code"),
  promo_code_valid: boolean("promo_code_valid").notNull().default(false),
  re_usage: text("re_usage").notNull(), // Yes | No | Planning
  re_solutions: text("re_solutions").notNull(),
  re_recommendations: text("re_recommendations").notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const insertRegistrationSchema = createInsertSchema(
  registrationsTable,
).omit({
  id: true,
  created_at: true,
});
export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrationsTable.$inferSelect;
