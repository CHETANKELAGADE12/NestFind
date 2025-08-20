"use client";

import { useFavorites } from "@/hooks/use-favorites";
import { allProperties } from "@/lib/properties";
import { PropertyCard } from "@/components/property-card";
import { Star } from "lucide-react";

export default function FavoritesPage() {
  const { favorites, isLoaded } = useFavorites();
  const favoriteProperties = allProperties.filter((property) =>
    favorites.includes(property.id)
  );

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center mb-8">
        <Star className="h-8 w-8 text-primary mr-3" />
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Your Favorite Properties
        </h1>
      </div>
      {isLoaded && favoriteProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favoriteProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-xl">
          <p className="text-lg text-muted-foreground">
            You haven't favorited any properties yet.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Click the heart icon on a property to save it here.
          </p>
        </div>
      )}
    </div>
  );
}
