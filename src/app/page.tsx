"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/property-card";
import { allProperties, type Property } from "@/lib/properties";
import { Search } from "lucide-react";

export default function HomePage() {
  const [properties] = useState<Property[]>(allProperties);
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [bedrooms, setBedrooms] = useState("all");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const locationMatch =
        location.trim() === "" ||
        property.address.toLowerCase().includes(location.toLowerCase()) ||
        property.city.toLowerCase().includes(location.toLowerCase()) ||
        property.state.toLowerCase().includes(location.toLowerCase());

      const typeMatch =
        propertyType === "all" || property.propertyType === propertyType;
      const bedsMatch =
        bedrooms === "all" || property.bedrooms >= Number(bedrooms);

      return locationMatch && typeMatch && bedsMatch;
    });
  }, [properties, location, propertyType, bedrooms]);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">
          Find Your Next Home
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Discover properties that match your lifestyle and budget.
        </p>
      </div>

      <div className="sticky top-[65px] z-40 bg-background/90 py-6 mb-8 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end bg-card p-6 rounded-xl shadow-md border">
          <div className="lg:col-span-2">
            <label className="text-sm font-medium text-muted-foreground">
              Location
            </label>
            <Input
              placeholder="City, Address, State..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Property Type
            </label>
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="House">House</SelectItem>
                <SelectItem value="Apartment">Apartment</SelectItem>
                <SelectItem value="Condo">Condo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Bedrooms
            </label>
            <Select value={bedrooms} onValueChange={setBedrooms}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="col-span-full text-center py-16 border-2 border-dashed rounded-xl">
            <p className="text-lg text-muted-foreground">No properties match your criteria.</p>
            <p className="text-sm text-muted-foreground mt-2">Try adjusting your search filters.</p>
        </div>
      )}
    </div>
  );
}
