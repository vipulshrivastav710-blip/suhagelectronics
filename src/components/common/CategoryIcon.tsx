import React from "react";
import {
  Tv,
  Refrigerator,
  Waves,
  Wind,
  UtensilsCrossed,
  Smartphone,
  Laptop,
  Headphones,
  Printer,
  Speaker,
  Armchair,
  BedDouble,
  DoorClosed,
  Utensils,
  Briefcase,
  Grid,
  Layers,
  Sparkles,
  LucideProps,
} from "lucide-react";

interface CategoryIconProps extends LucideProps {
  name: string;
}

export function CategoryIcon({ name, ...props }: CategoryIconProps) {
  switch (name) {
    case "Tv":
      return <Tv {...props} />;
    case "Refrigerator":
      return <Refrigerator {...props} />;
    case "Waves":
      return <Waves {...props} />;
    case "Wind":
      return <Wind {...props} />;
    case "UtensilsCrossed":
      return <UtensilsCrossed {...props} />;
    case "Smartphone":
      return <Smartphone {...props} />;
    case "Laptop":
      return <Laptop {...props} />;
    case "Headphones":
      return <Headphones {...props} />;
    case "Printer":
      return <Printer {...props} />;
    case "Speaker":
      return <Speaker {...props} />;
    case "Armchair":
      return <Armchair {...props} />;
    case "BedDouble":
      return <BedDouble {...props} />;
    case "DoorClosed":
      return <DoorClosed {...props} />;
    case "Utensils":
      return <Utensils {...props} />;
    case "Briefcase":
      return <Briefcase {...props} />;
    case "Grid":
      return <Grid {...props} />;
    case "Layers":
      return <Layers {...props} />;
    case "Sparkles":
    default:
      return <Sparkles {...props} />;
  }
}
