"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Bed, Bath, ArrowRight } from "lucide-react";
import type { Property } from "@/lib/properties";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(property.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="flex flex-col overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <CardHeader className="p-0 relative">
        <Link href={`/properties/${property.id}`} className="block">
          <Image
            src={property.images[0]}
            alt={`Image of ${property.address}`}
            width={400}
            height={250}
            className="w-full h-56 object-cover"
            data-ai-hint="house exterior"
          />
        </Link>
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-3 right-3 rounded-full bg-white/80 hover:bg-white text-destructive w-10 h-10"
          onClick={() => toggleFavorite(property.id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={cn(
              "h-6 w-6 transition-all",
              isFavorite
                ? "fill-destructive text-destructive"
                : "fill-transparent text-white"
            )}
          />
        </Button>
        <Badge variant="secondary" className="absolute bottom-3 left-3">
          {property.propertyType}
        </Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <p className="text-2xl font-bold text-primary">
          {formatPrice(property.price)}
        </p>
        <CardTitle className="text-xl mt-1 mb-2">{property.address}</CardTitle>
        <p className="text-sm text-muted-foreground">{`${property.city}, ${property.state} ${property.zip}`}</p>
        <div className="mt-4 flex items-center space-x-4 text-muted-foreground">
          <div className="flex items-center">
            <Bed className="h-5 w-5 mr-1.5 text-primary" />
            <span>{property.bedrooms} beds</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-5 w-5 mr-1.5 text-primary" />
            <span>{property.bathrooms} baths</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-secondary/30">
        <Link href={`/properties/${property.id}`} className="w-full">
          <Button className="w-full" variant="default">
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
