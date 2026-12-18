import {z} from "zod";
import {CATEGORIES} from "@/constants/category_constants";

export const todoSchema = z.object({
    title: z.string().trim().min(1).max(100),
    description: z.string().trim().max(500),
    priority: z.enum(["low", "medium", "high"]),
    dueDate: z.union([z.iso.date(), z.literal("")]),
    category: z.enum(["", ...CATEGORIES]),
});

export const todoIdSchema = z.string().regex(/^[a-f\d]{24}$/i);
