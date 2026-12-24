import { ObjectId } from "mongodb";
import { z } from "zod";

export const objectIdSchema = z
  .string()
  .refine((value) => ObjectId.isValid(value) && new ObjectId(value).toHexString() === value, {
    message: "Invalid id",
  });

export const listNameSchema = z
  .string()
  .trim()
  .min(1, "Give the list a name.")
  .max(80, "List names can be up to 80 characters.");

export const itemTextSchema = z
  .string()
  .trim()
  .min(1, "Write something for the item.")
  .max(300, "Items can be up to 300 characters.");
