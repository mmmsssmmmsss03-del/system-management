import * as z from "zod";

export const schemaProduct = z.object({
    name: z.string().min(1,'name is required'),
    price: z.coerce.number().min(1,'price can not be zero'),
    quantity: z.coerce.number().int().min(0,'quantity must be non-negative'),
    lowStockAt: z.coerce.number().int().min(0,'low stock must be non-negative').optional()
});

export function validateSchema<T>(schema:z.ZodSchema<T>,data:unknown):T{
    const result = schema.safeParse(data)

    if(!result.success){
        const error = result.error.issues.map((issue)=> issue.message)
        throw new Error(error.join(','))
    }
    return result.data
}


