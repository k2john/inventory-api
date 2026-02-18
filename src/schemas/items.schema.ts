import { z } from "zod";

/* =================================
   Allowed Condition Values
================================= */

export const conditionEnum = z.enum([
  "good",
  "needs_repair",
  "for_replacement"
]);

/* =================================
   CREATE ITEM SCHEMA (POST)
   - id must NOT be sent
================================= */

export const createItemSchema = z.object({
  itemName: z.string().trim().min(2, "Item name must be at least 2 characters"),
  category: z.string().trim().min(2, "Category must be at least 2 characters"),
  quantity: z.number().int("Quantity must be an integer").min(1, "Quantity must be at least 1"),
  condition: conditionEnum
}).strict(); 
// .strict() ensures no extra fields like "id"

/* =================================
   UPDATE ITEM SCHEMA (PUT)
================================= */

export const updateItemSchema = createItemSchema;
