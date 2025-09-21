import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const destinations = pgTable("destinations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  travelTime: integer("travel_time").notNull(),
  imageUrl: text("image_url").notNull(),
  coordinates: text("coordinates").notNull(), // JSON string for x,y coordinates
  category: text("category").notNull(),
});

export const artifacts = pgTable("artifacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  coordinates: text("coordinates").notNull(), // JSON string for x,y coordinates
  category: text("category").notNull().default("artifact"),
});

export const insertDestinationSchema = createInsertSchema(destinations).pick({
  name: true,
  description: true,
  travelTime: true,
  imageUrl: true,
  coordinates: true,
  category: true,
});

export const insertArtifactSchema = createInsertSchema(artifacts).pick({
  name: true,
  description: true,
  imageUrl: true,
  coordinates: true,
  category: true,
});

export type InsertDestination = z.infer<typeof insertDestinationSchema>;
export type Destination = typeof destinations.$inferSelect;
export type InsertArtifact = z.infer<typeof insertArtifactSchema>;
export type Artifact = typeof artifacts.$inferSelect;
