import { z } from "zod";

// Specimen data schema matching the e-rocks data structure
export const specimenSchema = z.object({
  nid: z.number(),
  title: z.string(),
  sku: z.string(),
  description: z.string(),
  image: z.string().url(),
  minerals: z.array(z.string()),
  locality: z.string(),
  locality_full: z.string(),
});

export type Specimen = z.infer<typeof specimenSchema>;

export interface CollectionData {
  total: number;
  collection: string;
  specimens: Specimen[];
}
