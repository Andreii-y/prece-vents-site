import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const registrationsTable = pgTable("registrations", {
  id: serial("id").primaryKey(),
  prescreen_answer: text("prescreen_answer").notNull(), // yes | no | planning
  full_name: text("full_name").notNull(),
  job_title: text("job_title").notNull(),
  company_name: text("company_name").notNull(),
  email: text("email").notNull().unique(),
  mobile_number: text("mobile_number").notNull(),
  inquiry_type: text("inquiry_type").notNull(), // attendee | sponsor | exhibitor | speaker
  created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertRegistrationSchema = createInsertSchema(registrationsTable).omit({
  id: true,
  created_at: true,
});
export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrationsTable.$inferSelect;
