import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Form submission schema
export const formSubmissions = pgTable("form_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  planType: text("plan_type").notNull(),
  billingCycle: text("billing_cycle").notNull(),
  addons: jsonb("addons").notNull().$type<string[]>(),
  totalPrice: integer("total_price").notNull(),
});

export const insertFormSubmissionSchema = createInsertSchema(formSubmissions).omit({
  id: true,
});

export type InsertFormSubmission = z.infer<typeof insertFormSubmissionSchema>;
export type FormSubmission = typeof formSubmissions.$inferSelect;

// Validation schemas for form steps
export const personalInfoSchema = z.object({
  name: z.string().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Please enter a valid email"),
  phone: z.string().min(1, "Phone number is required").regex(/^[\d\s\-+()]+$/, "Please enter a valid phone number"),
});

export const planSelectionSchema = z.object({
  planType: z.enum(["arcade", "advanced", "pro"], {
    required_error: "Please select a plan",
  }),
  billingCycle: z.enum(["monthly", "yearly"]),
});

export const addonsSchema = z.object({
  addons: z.array(z.enum(["online-service", "larger-storage", "customizable-profile"])),
});

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type PlanSelection = z.infer<typeof planSelectionSchema>;
export type AddonsSelection = z.infer<typeof addonsSchema>;

// Plan data types
export interface Plan {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  icon: string;
}

export interface Addon {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
}

// Complete form data
export interface FormData {
  personalInfo: PersonalInfo;
  planSelection: PlanSelection;
  addons: string[];
}
