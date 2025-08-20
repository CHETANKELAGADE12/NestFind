"use client";

import { useFormState, useFormStatus } from "react-dom";
import { generateDescriptionAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Sparkles, Loader2, FileText, Terminal } from "lucide-react";
import { useEffect, useRef } from "react";

const initialState = {
  description: "",
  error: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4" />
      )}
      Generate Description
    </Button>
  );
}

export function GenerateDescriptionForm() {
  const [state, formAction] = useFormState(
    generateDescriptionAction,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.description) {
      // Do not reset the form on success to allow for tweaks
    }
  }, [state.description]);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <form action={formAction} ref={formRef}>
        <Card>
          <CardHeader>
            <CardTitle>Property Details</CardTitle>
            <CardDescription>
              Enter the key details of the property to generate a compelling
              description.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="propertyType">Property Type</Label>
                <Input
                  id="propertyType"
                  name="propertyType"
                  placeholder="e.g., House, Apartment"
                  required
                />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g., Beverly Hills, CA"
                  required
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Input
                  id="bedrooms"
                  name="bedrooms"
                  type="number"
                  placeholder="e.g., 4"
                  required
                />
              </div>
              <div>
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Input
                  id="bathrooms"
                  name="bathrooms"
                  type="number"
                  placeholder="e.g., 3"
                  required
                />
              </div>
              <div>
                <Label htmlFor="squareFootage">Square Footage</Label>
                <Input
                  id="squareFootage"
                  name="squareFootage"
                  type="number"
                  placeholder="e.g., 2500"
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="keyFeatures">Key Features</Label>
              <Textarea
                id="keyFeatures"
                name="keyFeatures"
                placeholder="List each feature on a new line, e.g.,&#10;Swimming pool&#10;Gourmet kitchen&#10;Mountain views"
                rows={5}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>

      <div className="space-y-4">
        <Card className="min-h-[200px] sticky top-24">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="mr-2 h-5 w-5" />
              Generated Description
            </CardTitle>
          </CardHeader>
          <CardContent>
            {state?.description ? (
              <p className="text-foreground/90">{state.description}</p>
            ) : (
              <p className="text-muted-foreground">
                The AI-generated description will appear here.
              </p>
            )}
          </CardContent>
        </Card>
        {state?.error && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
