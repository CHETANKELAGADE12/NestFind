import Image from "next/image";
import { allProperties } from "@/lib/properties";
import { notFound } from "next/navigation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Bed,
  Bath,
  Square,
  MapPin,
  CheckCircle,
  Mail,
  Phone,
} from "lucide-react";
import AgentContactForm from "./agent-contact-form";

type PropertyPageProps = {
  params: {
    id: string;
  };
};

export default function PropertyPage({ params }: PropertyPageProps) {
  const property = allProperties.find((p) => p.id === params.id);

  if (!property) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Carousel className="w-full rounded-xl overflow-hidden shadow-lg">
            <CarouselContent>
              {property.images.map((src, index) => (
                <CarouselItem key={index}>
                  <Image
                    src={src}
                    alt={`View ${index + 1} of ${property.address}`}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-cover aspect-[3/2]"
                    data-ai-hint="house interior"
                    priority={index === 0}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-16" />
            <CarouselNext className="mr-16" />
          </Carousel>

          <Card className="mt-8">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-3xl font-bold">
                    {property.address}
                  </CardTitle>
                  <p className="text-lg text-muted-foreground flex items-center mt-2">
                    <MapPin className="h-5 w-5 mr-2" />
                    {`${property.city}, ${property.state} ${property.zip}`}
                  </p>
                </div>
                <Badge variant="secondary" className="text-lg">
                  {property.propertyType}
                </Badge>
              </div>
              <p className="text-4xl font-bold text-primary pt-4">
                {formatPrice(property.price)}
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-lg text-muted-foreground border-t border-b py-4 my-4">
                <span className="flex items-center font-medium">
                  <Bed className="h-5 w-5 mr-2 text-primary" /> {property.bedrooms}{" "}
                  Bedrooms
                </span>
                <span className="flex items-center font-medium">
                  <Bath className="h-5 w-5 mr-2 text-primary" />{" "}
                  {property.bathrooms} Bathrooms
                </span>
                <span className="flex items-center font-medium">
                  <Square className="h-5 w-5 mr-2 text-primary" />{" "}
                  {property.sqft.toLocaleString()} sqft
                </span>
              </div>
              <div className="prose max-w-none text-foreground/90 mt-6">
                <h3 className="text-2xl font-semibold mb-2">Description</h3>
                <p>{property.description}</p>
                <h3 className="text-2xl font-semibold mt-6 mb-2">Features</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 list-none p-0">
                  {property.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24 shadow-lg">
            <CardHeader>
              <CardTitle>Contact Agent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 mb-6">
                <Image
                  src={property.agent.avatar}
                  alt={property.agent.name}
                  width={64}
                  height={64}
                  className="rounded-full"
                  data-ai-hint="person portrait"
                />
                <div>
                  <p className="font-bold text-lg">{property.agent.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center mt-1">
                    <Phone className="h-4 w-4 mr-1.5" /> {property.agent.phone}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center mt-1">
                    <Mail className="h-4 w-4 mr-1.5" /> {property.agent.email}
                  </p>
                </div>
              </div>
              <AgentContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
