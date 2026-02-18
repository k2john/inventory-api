"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const items_schema_1 = require("../schemas/items.schema");
const items_1 = require("../data/items");
const router = (0, express_1.Router)();
/* ================================
   RESPONSE FORMAT
================================ */
const successResponse = (data, message = "Success") => ({
    success: true,
    message,
    data
});
const errorResponse = (message) => ({
    success: false,
    message
});
/* ================================
   GET ALL ITEMS
================================ */
router.get("/", (req, res) => {
    res.status(200).json(successResponse(items_1.items));
});
/* ================================
   GET ITEM BY ID
================================ */
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const item = items_1.items.find((item) => item.id === id);
    if (!item) {
        return res.status(404).json(errorResponse("Item not found"));
    }
    res.status(200).json(successResponse(item));
});
/* ================================
   POST CREATE ITEM
================================ */
router.post("/", (req, res) => {
    try {
        const validatedData = items_schema_1.createItemSchema.parse(req.body);
        const newItem = {
            id: items_1.items.length ? items_1.items[items_1.items.length - 1].id + 1 : 1,
            ...validatedData
        };
        items_1.items.push(newItem);
        res.status(201).json(successResponse(newItem, "Item created"));
    }
    catch (error) {
        res.status(400).json(errorResponse(error.errors?.[0]?.message || "Invalid input"));
    }
});
/* ================================
   PUT UPDATE ITEM
================================ */
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const itemIndex = items_1.items.findIndex((item) => item.id === id);
    if (itemIndex === -1) {
        return res.status(404).json(errorResponse("Item not found"));
    }
    try {
        const validatedData = items_schema_1.updateItemSchema.parse(req.body);
        items_1.items[itemIndex] = { id, ...validatedData };
        res.status(200).json(successResponse(items_1.items[itemIndex], "Item updated"));
    }
    catch (error) {
        res.status(400).json(errorResponse(error.errors?.[0]?.message || "Invalid input"));
    }
});
/* ================================
   DELETE ITEM
================================ */
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const itemIndex = items_1.items.findIndex((item) => item.id === id);
    if (itemIndex === -1) {
        return res.status(404).json(errorResponse("Item not found"));
    }
    const deletedItem = items_1.items.splice(itemIndex, 1);
    res.status(200).json(successResponse(deletedItem[0], "Item deleted"));
});
exports.default = router;
