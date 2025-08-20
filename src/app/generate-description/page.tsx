import { GenerateDescriptionForm } from "./generate-description-form";
import { Sparkles } from "lucide-react";

export default function GenerateDescriptionPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary flex items-center justify-center">
          <Sparkles className="h-10 w-10 mr-4" />
          AI Listing Description Generator
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Turn boring property facts into an exciting sales pitch with the power
          of AI.
        </p>
      </div>
      <GenerateDescriptionForm />
    </div>
  );
}
