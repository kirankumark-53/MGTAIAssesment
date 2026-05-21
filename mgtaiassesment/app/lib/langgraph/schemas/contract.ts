import { z } from 'zod';

export const ContractSchema = z.object({
  vendorName: z.string().min(1, "Vendor name is required"),
  
  amount: z.number().positive("Amount must be greater than zero"),
  
  // Coerce allows strings (from forms/JSON) to be automatically cast to Date objects
  startDate: z.coerce.date(),
  
  endDate: z.coerce.date(),
  
  // Enum ensures only these specific strings are accepted
  riskLevel: z.enum(['low', 'medium', 'high']),
}).refine((data) => data.endDate > data.startDate, {
  message: "End date must be after the start date",
  path: ["endDate"], 
});

// Extract the TypeScript type from the schema
export type ContractSchema = z.infer<typeof ContractSchema>;