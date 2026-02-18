"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateItemSchema = exports.createItemSchema = exports.conditionEnum = void 0;
const zod_1 = require("zod");
/* =================================
   Allowed Condition Values
================================= */
exports.conditionEnum = zod_1.z.enum([
    "good",
    "needs_repair",
    "for_replacement"
]);
/* =================================
   CREATE ITEM SCHEMA (POST)
   - id must NOT be sent
================================= */
exports.createItemSchema = zod_1.z.object({
    itemName: zod_1.z.string().trim().min(2, "Item name must be at least 2 characters"),
    category: zod_1.z.string().trim().min(2, "Category must be at least 2 characters"),
    quantity: zod_1.z.number().int("Quantity must be an integer").min(1, "Quantity must be at least 1"),
    condition: exports.conditionEnum
}).strict();
// .strict() ensures no extra fields like "id"
/* =================================
   UPDATE ITEM SCHEMA (PUT)
================================= */
exports.updateItemSchema = exports.createItemSchema;
