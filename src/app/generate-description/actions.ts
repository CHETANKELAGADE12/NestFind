"use server";

import {
  generateListingDescription,
  type GenerateListingDescriptionInput,
} from "@/ai/flows/generate-listing-description";
import { z } from "zod";

const ActionInputSchema = z.object({
  propertyType: z.string().min(1, "Property type is required."),
  location: z.string().min(1, "Location is required."),
  bedrooms: z.coerce.number().min(0, "Bedrooms cannot be negative."),
  bathrooms: z.coerce.number().min(0, "Bathrooms cannot be negative."),
  squareFootage: z.coerce.number().min(1, "Square footage must be positive."),
  keyFeatures: z.string().min(1, "Please list at least one key feature."),
});

type ActionState = {
  description?: string;
  error?: string;
};

export async function generateDescriptionAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rawInput = Object.fromEntries(formData.entries());

  const validation = ActionInputSchema.safeParse(rawInput);

  if (!validation.success) {
    return { error: validation.error.errors.map((e) => e.message).join("\n") };
  }

  try {
    const aiInput: GenerateListingDescriptionInput = {
      ...validation.data,
      keyFeatures: validation.data.keyFeatures
        .split("\n")
        .filter((f) => f.trim() !== ""),
    };
    const result = await generateListingDescription(aiInput);
    return { description: result.description };
  } catch (e: any) {
    return { error: e.message || "An unknown error occurred." };
  }
}
