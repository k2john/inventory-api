import { Router, Request, Response } from "express";
import { createItemSchema, updateItemSchema } from "../schemas/items.schema";
import { items } from "../data/items";

const router = Router();

/* ================================
   RESPONSE FORMAT
================================ */

const successResponse = (data: any, message = "Success") => ({
  success: true,
  message,
  data
});

const errorResponse = (message: string) => ({
  success: false,
  message
});

/* ================================
   GET ALL ITEMS
================================ */

router.get("/", (req: Request, res: Response) => {
  res.status(200).json(successResponse(items));
});

/* ================================
   GET ITEM BY ID
================================ */

router.get("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const item = items.find((item) => item.id === id);

  if (!item) {
    return res.status(404).json(errorResponse("Item not found"));
  }

  res.status(200).json(successResponse(item));
});

/* ================================
   POST CREATE ITEM
================================ */

router.post("/", (req: Request, res: Response) => {
  try {
    const validatedData = createItemSchema.parse(req.body);

    const newItem = {
      id: items.length ? items[items.length - 1].id + 1 : 1,
      ...validatedData
    };

    items.push(newItem);

    res.status(201).json(successResponse(newItem, "Item created"));
  } catch (error: any) {
    res.status(400).json(errorResponse(error.errors?.[0]?.message || "Invalid input"));
  }
});

/* ================================
   PUT UPDATE ITEM
================================ */

router.put("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const itemIndex = items.findIndex((item) => item.id === id);

  if (itemIndex === -1) {
    return res.status(404).json(errorResponse("Item not found"));
  }

  try {
    const validatedData = updateItemSchema.parse(req.body);

    items[itemIndex] = { id, ...validatedData };

    res.status(200).json(successResponse(items[itemIndex], "Item updated"));
  } catch (error: any) {
    res.status(400).json(errorResponse(error.errors?.[0]?.message || "Invalid input"));
  }
});

/* ================================
   DELETE ITEM
================================ */

router.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const itemIndex = items.findIndex((item) => item.id === id);

  if (itemIndex === -1) {
    return res.status(404).json(errorResponse("Item not found"));
  }

  const deletedItem = items.splice(itemIndex, 1);

  res.status(200).json(successResponse(deletedItem[0], "Item deleted"));
});

export default router;
